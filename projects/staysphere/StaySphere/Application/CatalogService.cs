using Microsoft.EntityFrameworkCore;
using StaySphere.Domain;
using StaySphere.Infrastructure;

namespace StaySphere.Application;

public sealed record SearchFilters(string? City, string? Category, string? Amenity, int? Guests,
    int? MaxNightlyCents, DateOnly? CheckIn, DateOnly? CheckOut, string? Sort, int? Page);
public sealed record SearchPage(Property[] Items, int Total, int Page, int PageSize);
public sealed record PropertyMetrics(int Id, string Property, string City, string Category,
    int BookedNights, decimal? Occupancy, int RevenueCents, decimal? AverageDailyRate, decimal? RevenuePerAvailableNight);
public sealed record RevenuePoint(DateOnly Date, int RevenueCents, int BookedNights);
public sealed record AnalyticsSnapshot(int Confirmed, int Cancelled, int Held, int Expired,
    decimal? AverageStay, decimal? AverageLeadTime, int RevenueCents, int BookedNights, int AvailableNights,
    PropertyMetrics[] Properties, RevenuePoint[] Trend, OutboxEvent[] RecentEvents);

public sealed class CatalogService(IDbContextFactory<MarketplaceDb> factory, TimeProvider clock)
{
    private DateOnly Today => DateOnly.FromDateTime(clock.GetUtcNow().UtcDateTime);

    public async Task<SearchPage> SearchAsync(SearchFilters filter, CancellationToken ct)
    {
        if (filter.Guests is < 1 or > 20 || filter.MaxNightlyCents is < 1 or > 10000000 ||
            filter.Page is < 1 or > 500 || new[] { filter.City, filter.Category, filter.Amenity }.Any(t => t?.Length > 60))
            throw new BookingProblem(400, "Invalid search filters.");
        if (filter.CheckIn.HasValue != filter.CheckOut.HasValue ||
            filter.CheckIn.HasValue && !new StayDates(filter.CheckIn.Value, filter.CheckOut!.Value).IsValid(Today))
            throw new BookingProblem(400, "Supply a valid check-in and check-out, or leave both dates empty.");

        await using var db = await factory.CreateDbContextAsync(ct);
        var query = db.Properties.AsNoTracking().Where(row => row.IsOpen);
        if (!string.IsNullOrWhiteSpace(filter.City)) query = query.Where(row => row.City == filter.City);
        if (!string.IsNullOrWhiteSpace(filter.Category)) query = query.Where(row => row.Category == filter.Category);
        if (!string.IsNullOrWhiteSpace(filter.Amenity)) query = query.Where(row => row.Amenities.Contains(filter.Amenity));
        if (filter.Guests.HasValue) query = query.Where(row => row.Capacity >= filter.Guests);
        if (filter.MaxNightlyCents.HasValue) query = query.Where(row => row.NightlyCents <= filter.MaxNightlyCents);
        if (filter.CheckIn.HasValue)
        {
            var now = clock.GetUtcNow().ToUnixTimeSeconds();
            var occupied = from night in db.OccupiedNights
                           join booking in db.Reservations on night.ReservationId equals booking.Id
                           where night.Date >= filter.CheckIn && night.Date < filter.CheckOut &&
                                 (booking.Status == ReservationStatus.Confirmed ||
                                  booking.Status == ReservationStatus.Held && booking.ExpiresUnix > now)
                           select night.PropertyId;
            query = query.Where(row => !occupied.Contains(row.Id));
        }
        var total = await query.CountAsync(ct);
        var ordered = filter.Sort == "capacity"
            ? query.OrderByDescending(row => row.Capacity).ThenBy(row => row.Id)
            : query.OrderBy(row => row.NightlyCents).ThenBy(row => row.Id);
        const int pageSize = 4;
        var page = Math.Min(filter.Page ?? 1, Math.Max(1, (total + pageSize - 1) / pageSize));
        return new(await ordered.Skip((page - 1) * pageSize).Take(pageSize).ToArrayAsync(ct), total, page, pageSize);
    }

    public async Task<Property[]> PropertiesAsync(CancellationToken ct)
    {
        await using var db = await factory.CreateDbContextAsync(ct);
        return await db.Properties.AsNoTracking().OrderBy(row => row.Name).ToArrayAsync(ct);
    }

    public async Task UpdatePropertyAsync(int id, int cents, bool open, CancellationToken ct)
    {
        if (cents is < 100 or > 1000000)
            throw new BookingProblem(400, "Set a nightly price from $1 to $10,000.");
        await using var db = await factory.CreateDbContextAsync(ct);
        var changed = await db.Properties.Where(row => row.Id == id)
            .ExecuteUpdateAsync(row => row.SetProperty(p => p.NightlyCents, cents).SetProperty(p => p.IsOpen, open), ct);
        if (changed == 0) throw new BookingProblem(404, "Property not found.");
    }

    public async Task<AnalyticsSnapshot> AnalyticsAsync(DateOnly from, DateOnly to, string? city, int? propertyId, CancellationToken ct)
    {
        var period = new StayDates(from, to);
        if (period.Length is < 1 or > 90)
            throw new BookingProblem(400, "Choose a reporting window from 1 to 90 nights.");
        await using var db = await factory.CreateDbContextAsync(ct);
        var properties = await db.Properties.AsNoTracking().Where(row =>
            (city == null || row.City == city) && (propertyId == null || row.Id == propertyId)).ToArrayAsync(ct);
        var ids = properties.Select(row => row.Id).ToArray();
        var bookings = await db.Reservations.AsNoTracking().Where(row =>
            ids.Contains(row.PropertyId) && row.CheckIn < to && row.CheckOut > from).ToArrayAsync(ct);
        var now = clock.GetUtcNow().ToUnixTimeSeconds();
        var confirmed = bookings.Where(row => row.Status == ReservationStatus.Confirmed).ToArray();
        var trend = period.Nights().Select(day =>
        {
            var active = confirmed.Where(row => row.CheckIn <= day && row.CheckOut > day).ToArray();
            return new RevenuePoint(day, active.Sum(row => row.NightlyCents), active.Length);
        }).ToArray();
        var metrics = properties.Select(property =>
        {
            var stays = confirmed.Where(row => row.PropertyId == property.Id).ToArray();
            int Nights(Reservation row) => Math.Min(to.DayNumber, row.CheckOut.DayNumber) -
                Math.Max(from.DayNumber, row.CheckIn.DayNumber);
            var nights = stays.Sum(Nights);
            var revenue = stays.Sum(row => Nights(row) * row.NightlyCents);
            return new PropertyMetrics(property.Id, property.Name, property.City, property.Category, nights,
                Divide(nights, period.Length), revenue, Divide(revenue, nights), Divide(revenue, period.Length));
        }).ToArray();
        var matchingBookings = bookings.Select(row => row.Id).ToArray();
        var events = await db.Outbox.AsNoTracking().Where(row => matchingBookings.Contains(row.ReservationId))
            .OrderByDescending(row => row.OccurredUnix).Take(12).ToArrayAsync(ct);
        return new(confirmed.Length, bookings.Count(row => row.Status == ReservationStatus.Cancelled),
            bookings.Count(row => ReservationService.EffectiveStatus(row, now) == ReservationStatus.Held),
            bookings.Count(row => ReservationService.EffectiveStatus(row, now) == ReservationStatus.Expired),
            confirmed.Length == 0 ? null : (decimal)confirmed.Average(row => row.CheckOut.DayNumber - row.CheckIn.DayNumber),
            confirmed.Length == 0 ? null : (decimal)confirmed.Average(row => row.CheckIn.DayNumber -
                DateOnly.FromDateTime(DateTimeOffset.FromUnixTimeSeconds(row.CreatedUnix).UtcDateTime).DayNumber),
            trend.Sum(row => row.RevenueCents), trend.Sum(row => row.BookedNights), period.Length * properties.Length,
            metrics, trend, events);
    }

    private static decimal? Divide(int numerator, int denominator) => denominator == 0 ? null : (decimal)numerator / denominator;
}
