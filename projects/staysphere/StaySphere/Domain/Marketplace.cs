namespace StaySphere.Domain;

public sealed class Property
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string City { get; set; }
    public required string Category { get; set; }
    public required string Amenities { get; set; }
    public int Capacity { get; set; }
    public int NightlyCents { get; set; }
    public bool IsOpen { get; set; } = true;
}

public enum ReservationStatus { Held, Confirmed, Cancelled, Expired }

public readonly record struct StayDates(DateOnly CheckIn, DateOnly CheckOut)
{
    public int Length => CheckOut.DayNumber - CheckIn.DayNumber;
    public bool IsValid(DateOnly today) =>
        CheckIn >= today && CheckIn.DayNumber - today.DayNumber <= 365 && Length is >= 1 and <= 30;

    public IEnumerable<DateOnly> Nights()
    {
        for (var index = 0; index < Length; index++)
            yield return CheckIn.AddDays(index);
    }
}

public sealed class Reservation
{
    public Guid Id { get; set; }
    public int PropertyId { get; set; }
    public required string GuestId { get; set; }
    public required string RequestKey { get; set; }
    public DateOnly CheckIn { get; set; }
    public DateOnly CheckOut { get; set; }
    public int Guests { get; set; }
    public int NightlyCents { get; set; }
    public long CreatedUnix { get; set; }
    public long ExpiresUnix { get; set; }
    public ReservationStatus Status { get; set; }
    public Guid Revision { get; set; }
}

public sealed class OccupiedNight
{
    public int PropertyId { get; set; }
    public DateOnly Date { get; set; }
    public Guid ReservationId { get; set; }
}

public sealed class OutboxEvent
{
    public Guid Id { get; set; }
    public Guid ReservationId { get; set; }
    public required string Type { get; set; }
    public long OccurredUnix { get; set; }
}
