using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using StaySphere.Application;
using StaySphere.Infrastructure;
using Xunit;

namespace StaySphere.Tests;

public sealed class BookingTests : IAsyncLifetime
{
    private readonly string database = Path.Combine(Path.GetTempPath(), $"stay-{Guid.NewGuid():N}.db");
    private readonly AdjustableTime clock = new(new DateTimeOffset(2026, 12, 4, 0, 0, 0, TimeSpan.Zero));
    private IDbContextFactory<MarketplaceDb> factory = null!;
    private ReservationService service = null!;

    public async Task InitializeAsync()
    {
        var options = new DbContextOptionsBuilder<MarketplaceDb>()
            .UseSqlite(new SqliteConnectionStringBuilder { DataSource = database, DefaultTimeout = 4, Pooling = false }.ToString())
            .Options;
        factory = new ContextFactory(options);
        service = new ReservationService(factory, clock);
        await using var context = factory.CreateDbContext();
        await context.Database.EnsureCreatedAsync();
    }

    public Task DisposeAsync()
    {
        File.Delete(database);
        return Task.CompletedTask;
    }

    private static HoldRequest Stay(string key, int from = 7, int to = 10) =>
        new(1, new DateOnly(2026, 12, from), new DateOnly(2026, 12, to), 2, key);

    [Fact]
    public async Task ConcurrentOverlapsCanOnlyClaimOneSetOfNights()
    {
        using var barrier = new Barrier(2);
        async Task<int> Attempt(string guest, int from, int to)
        {
            barrier.SignalAndWait(TimeSpan.FromSeconds(5));
            try { await service.HoldAsync(guest, Stay(guest, from, to), default); return 200; }
            catch (BookingProblem error) { return error.Status; }
        }
        var outcomes = await Task.WhenAll(
            Task.Run(() => Attempt("guest-a", 7, 10)),
            Task.Run(() => Attempt("guest-b", 9, 12)));
        Assert.Equal([200, 409], outcomes.Order().ToArray());
        await using var db = factory.CreateDbContext();
        Assert.Equal(3, await db.OccupiedNights.CountAsync());
        Assert.Single(await db.Outbox.ToListAsync());
    }

    [Fact]
    public async Task ReplayDoesNotCreateExtraInventoryOrEventsAndRejectsChangedPayload()
    {
        var booking = await service.HoldAsync("guest", Stay("first"), default);
        Assert.Equal(booking.Id, (await service.HoldAsync("guest", Stay("first"), default)).Id);
        var changed = await Assert.ThrowsAsync<BookingProblem>(() => service.HoldAsync("guest", Stay("first", 8, 10), default));
        Assert.Equal(409, changed.Status);
        await using var db = factory.CreateDbContext();
        Assert.Equal(3, await db.OccupiedNights.CountAsync());
        Assert.Single(await db.Outbox.ToListAsync());
    }

    [Fact]
    public async Task ConfirmCancelAndExpireRespectOwnershipAndAvailability()
    {
        var expired = await service.HoldAsync("guest", Stay("expired"), default);
        clock.Now = clock.Now.AddMinutes(6);
        Assert.Equal(409, (await Assert.ThrowsAsync<BookingProblem>(
            () => service.ConfirmAsync("guest", expired.Id, default))).Status);
        var fresh = await service.HoldAsync("other", Stay("fresh"), default);
        Assert.Equal(404, (await Assert.ThrowsAsync<BookingProblem>(
            () => service.ConfirmAsync("guest", fresh.Id, default))).Status);
        Assert.Equal("Confirmed", (await service.ConfirmAsync("other", fresh.Id, default)).Status);
        Assert.Equal("Confirmed", (await service.ConfirmAsync("other", fresh.Id, default)).Status);
        Assert.Equal("Cancelled", (await service.CancelAsync("other", fresh.Id, default)).Status);
        Assert.Equal("Held", (await service.HoldAsync("guest", Stay("available"), default)).Status);
        await using var db = factory.CreateDbContext();
        Assert.Equal(1, await db.Outbox.CountAsync(item => item.Type == "ReservationConfirmed"));
        Assert.Equal(1, await db.Outbox.CountAsync(item => item.Type == "ReservationExpired"));
    }

    [Fact]
    public async Task ReportUsesOnlyConfirmedNightsInsideSelectedWindow()
    {
        var booking = await service.HoldAsync("guest", Stay("report"), default);
        await service.ConfirmAsync("guest", booking.Id, default);
        var catalog = new CatalogService(factory, clock);
        var report = await catalog.AnalyticsAsync(new(2026, 12, 8), new(2026, 12, 9), "Boston", 1, default);
        Assert.Equal(18500, report.RevenueCents);
        Assert.Equal(1, report.BookedNights);
        Assert.Equal(1, report.AvailableNights);
        Assert.Equal(3m, report.AverageStay);
    }

    [Theory]
    [InlineData(7, 7)]
    [InlineData(8, 6)]
    public async Task InvalidDateRangesAreRejected(int from, int to) =>
        Assert.Equal(400, (await Assert.ThrowsAsync<BookingProblem>(
            () => service.HoldAsync("guest", Stay("invalid", from, to), default))).Status);

    private sealed class ContextFactory(DbContextOptions<MarketplaceDb> options) : IDbContextFactory<MarketplaceDb>
    {
        public MarketplaceDb CreateDbContext() => new(options);
    }

    private sealed class AdjustableTime(DateTimeOffset start) : TimeProvider
    {
        public DateTimeOffset Now { get; set; } = start;
        public override DateTimeOffset GetUtcNow() => Now;
    }
}
