using Microsoft.EntityFrameworkCore;
using StaySphere.Domain;

namespace StaySphere.Infrastructure;

public sealed class MarketplaceDb(DbContextOptions<MarketplaceDb> options) : DbContext(options)
{
    public DbSet<Property> Properties => Set<Property>();
    public DbSet<Reservation> Reservations => Set<Reservation>();
    public DbSet<OccupiedNight> OccupiedNights => Set<OccupiedNight>();
    public DbSet<OutboxEvent> Outbox => Set<OutboxEvent>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        var properties = model.Entity<Property>();
        properties.HasIndex(row => new { row.City, row.Category });
        properties.ToTable(table =>
        {
            table.HasCheckConstraint("CK_Property_NightlyCents", "NightlyCents > 0");
            table.HasCheckConstraint("CK_Property_Capacity", "Capacity > 0");
        });
        properties.HasData(
            new Property { Id = 1, Name = "Beacon Loft", City = "Boston", Category = "Apartment", Amenities = "Workspace, Kitchen", Capacity = 2, NightlyCents = 18500 },
            new Property { Id = 2, Name = "Harbor Townhouse", City = "Boston", Category = "House", Amenities = "Kitchen, Parking", Capacity = 6, NightlyCents = 31500 },
            new Property { Id = 3, Name = "Fremont Studio", City = "Seattle", Category = "Apartment", Amenities = "Workspace", Capacity = 2, NightlyCents = 13800 },
            new Property { Id = 4, Name = "Lake Union Flat", City = "Seattle", Category = "Apartment", Amenities = "Kitchen, Workspace", Capacity = 4, NightlyCents = 24500 },
            new Property { Id = 5, Name = "East Austin Casita", City = "Austin", Category = "House", Amenities = "Parking, Workspace", Capacity = 4, NightlyCents = 16800 },
            new Property { Id = 6, Name = "Hill Country Bungalow", City = "Austin", Category = "House", Amenities = "Kitchen, Parking", Capacity = 6, NightlyCents = 28500 });

        var reservations = model.Entity<Reservation>();
        reservations.Property(row => row.GuestId).HasMaxLength(64);
        reservations.Property(row => row.RequestKey).HasMaxLength(96);
        reservations.Property(row => row.Revision).IsConcurrencyToken();
        reservations.Property(row => row.Status).HasConversion<string>().HasMaxLength(16);
        reservations.HasIndex(row => new { row.GuestId, row.RequestKey }).IsUnique();
        reservations.HasIndex(row => new { row.Status, row.ExpiresUnix });
        reservations.HasOne<Property>().WithMany().HasForeignKey(row => row.PropertyId);
        reservations.ToTable(table =>
            table.HasCheckConstraint("CK_Reservation_DateRange", "CheckOut > CheckIn"));

        var nights = model.Entity<OccupiedNight>();
        nights.HasKey(row => new { row.PropertyId, row.Date });
        nights.HasOne<Reservation>().WithMany().HasForeignKey(row => row.ReservationId);
        var outbox = model.Entity<OutboxEvent>();
        outbox.Property(row => row.Type).HasMaxLength(48);
        outbox.HasOne<Reservation>().WithMany().HasForeignKey(row => row.ReservationId);
    }
}
