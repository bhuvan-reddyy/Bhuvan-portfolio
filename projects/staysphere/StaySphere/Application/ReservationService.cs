using System.Data;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using StaySphere.Domain;
using StaySphere.Infrastructure;

namespace StaySphere.Application;

public sealed record HoldRequest(int PropertyId, DateOnly CheckIn, DateOnly CheckOut, int Guests, string? RequestKey);
public sealed record BookingView(Guid Id, int PropertyId, DateOnly CheckIn, DateOnly CheckOut, int Guests,
    int TotalCents, string Status, long HoldExpiresUnix);
public sealed class BookingProblem(int status, string message) : Exception(message)
{
    public int Status { get; } = status;
}

public sealed class ReservationService(IDbContextFactory<MarketplaceDb> factory, TimeProvider time)
{
    public async Task<BookingView> HoldAsync(string guestId, HoldRequest request, CancellationToken ct)
    {
        var dates = new StayDates(request.CheckIn, request.CheckOut);
        if (!dates.IsValid(DateOnly.FromDateTime(time.GetUtcNow().UtcDateTime)) ||
            request.Guests is < 1 or > 20 || string.IsNullOrWhiteSpace(request.RequestKey) ||
            request.RequestKey.Length > 96)
            throw new BookingProblem(400, "Choose a valid stay of 1–30 nights and supply a request key.");

        var key = request.RequestKey;
        try
        {
            return await WriteAsync(async (db, now) =>
            {
                var prior = await db.Reservations.SingleOrDefaultAsync(row =>
                    row.GuestId == guestId && row.RequestKey == key, ct);
                if (prior is not null)
                    return Replay(prior, request, now);

                var property = await db.Properties.FindAsync([request.PropertyId], ct)
                    ?? throw new BookingProblem(404, "Property not found.");
                if (!property.IsOpen || request.Guests > property.Capacity)
                    throw new BookingProblem(409, "The property is unavailable for this request.");
                await ExpireAsync(db, property.Id, now, ct);
                if (await db.OccupiedNights.AnyAsync(row => row.PropertyId == property.Id &&
                    row.Date >= dates.CheckIn && row.Date < dates.CheckOut, ct))
                    throw new BookingProblem(409, "One or more requested nights are unavailable.");

                var booking = new Reservation
                {
                    Id = Guid.NewGuid(), PropertyId = property.Id, GuestId = guestId, RequestKey = key,
                    CheckIn = dates.CheckIn, CheckOut = dates.CheckOut, Guests = request.Guests,
                    NightlyCents = property.NightlyCents, CreatedUnix = now, ExpiresUnix = now + 300,
                    Status = ReservationStatus.Held, Revision = Guid.NewGuid()
                };
                db.Reservations.Add(booking);
                db.OccupiedNights.AddRange(dates.Nights().Select(date => new OccupiedNight
                    { Date = date, PropertyId = property.Id, ReservationId = booking.Id }));
                AddEvent(db, booking, "ReservationHeld", now);
                return View(booking, now);
            }, ct);
        }
        catch (DbUpdateException error) when (IsUniqueViolation(error.InnerException))
        {
            await using var db = await factory.CreateDbContextAsync(ct);
            var prior = await db.Reservations.AsNoTracking().SingleOrDefaultAsync(row =>
                row.GuestId == guestId && row.RequestKey == key, ct);
            if (prior is not null)
                return Replay(prior, request, time.GetUtcNow().ToUnixTimeSeconds());
            throw new BookingProblem(409, "One or more requested nights were booked by another request.");
        }
    }

    public Task<BookingView> ConfirmAsync(string guestId, Guid id, CancellationToken ct) =>
        TransitionAsync(guestId, id, confirm: true, ct);

    public Task<BookingView> CancelAsync(string guestId, Guid id, CancellationToken ct) =>
        TransitionAsync(guestId, id, confirm: false, ct);

    public async Task<BookingView[]> ForGuestAsync(string guestId, CancellationToken ct)
    {
        await using var db = await factory.CreateDbContextAsync(ct);
        var rows = await db.Reservations.AsNoTracking().Where(row => row.GuestId == guestId)
            .OrderByDescending(row => row.CreatedUnix).Take(50).ToArrayAsync(ct);
        return rows.Select(row => View(row, time.GetUtcNow().ToUnixTimeSeconds())).ToArray();
    }

    private Task<BookingView> TransitionAsync(string guestId, Guid id, bool confirm, CancellationToken ct) =>
        WriteAsync(async (db, now) =>
        {
            var booking = await db.Reservations.SingleOrDefaultAsync(row => row.Id == id && row.GuestId == guestId, ct)
                ?? throw new BookingProblem(404, "Reservation not found.");
            var status = EffectiveStatus(booking, now);
            if (confirm && status == ReservationStatus.Confirmed ||
                !confirm && status == ReservationStatus.Cancelled)
                return View(booking, now);
            if (status == ReservationStatus.Expired || confirm && status != ReservationStatus.Held)
                throw new BookingProblem(409, "The reservation is no longer eligible for this transition.");

            booking.Status = confirm ? ReservationStatus.Confirmed : ReservationStatus.Cancelled;
            booking.Revision = Guid.NewGuid();
            if (!confirm)
                await db.OccupiedNights.Where(night => night.ReservationId == id).ExecuteDeleteAsync(ct);
            AddEvent(db, booking, confirm ? "MockPaymentAccepted" : "ReservationCancelled", now);
            if (confirm) AddEvent(db, booking, "ReservationConfirmed", now);
            return View(booking, now);
        }, ct);

    private async Task<T> WriteAsync<T>(Func<MarketplaceDb, long, Task<T>> action, CancellationToken ct)
    {
        for (var attempt = 0; ; attempt++)
        {
            try
            {
                await using var db = await factory.CreateDbContextAsync(ct);
                await using var transaction = await db.Database.BeginTransactionAsync(IsolationLevel.Serializable, ct);
                var output = await action(db, time.GetUtcNow().ToUnixTimeSeconds());
                await db.SaveChangesAsync(ct);
                await transaction.CommitAsync(ct);
                return output;
            }
            catch (Exception error) when (IsRetryable(error))
            {
                if (attempt == 4)
                    throw new BookingProblem(409, "Inventory changed. Retry using the same request key.");
                await Task.Delay(TimeSpan.FromMilliseconds(25 * (attempt + 1)), ct);
            }
        }
    }

    private static async Task ExpireAsync(MarketplaceDb db, int propertyId, long now, CancellationToken ct)
    {
        var expired = await db.Reservations.Where(row => row.PropertyId == propertyId &&
            row.Status == ReservationStatus.Held && row.ExpiresUnix <= now).ToListAsync(ct);
        if (expired.Count == 0) return;
        var ids = expired.Select(row => row.Id).ToArray();
        await db.OccupiedNights.Where(night => ids.Contains(night.ReservationId)).ExecuteDeleteAsync(ct);
        foreach (var booking in expired)
        {
            booking.Status = ReservationStatus.Expired;
            booking.Revision = Guid.NewGuid();
            AddEvent(db, booking, "ReservationExpired", now);
        }
    }

    private static BookingView Replay(Reservation prior, HoldRequest request, long now)
    {
        if (prior.PropertyId != request.PropertyId || prior.CheckIn != request.CheckIn ||
            prior.CheckOut != request.CheckOut || prior.Guests != request.Guests)
            throw new BookingProblem(409, "This request key is already associated with another stay.");
        return View(prior, now);
    }

    public static ReservationStatus EffectiveStatus(Reservation booking, long now) =>
        booking.Status == ReservationStatus.Held && booking.ExpiresUnix <= now ? ReservationStatus.Expired : booking.Status;

    private static BookingView View(Reservation booking, long now) =>
        new(booking.Id, booking.PropertyId, booking.CheckIn, booking.CheckOut, booking.Guests,
            booking.NightlyCents * (booking.CheckOut.DayNumber - booking.CheckIn.DayNumber),
            EffectiveStatus(booking, now).ToString(), booking.ExpiresUnix);

    private static void AddEvent(MarketplaceDb db, Reservation booking, string type, long now) =>
        db.Outbox.Add(new() { Id = Guid.NewGuid(), ReservationId = booking.Id, Type = type, OccurredUnix = now });

    private static bool IsUniqueViolation(Exception? error) =>
        error is SqliteException { SqliteExtendedErrorCode: 1555 or 2067 } or SqlException { Number: 2601 or 2627 };

    private static bool IsRetryable(Exception error) =>
        error is DbUpdateConcurrencyException ||
        (error is DbUpdateException ? error.InnerException : error)
            is SqliteException { SqliteErrorCode: 5 or 6 } or SqlException { Number: 1205 or 1222 };
}
