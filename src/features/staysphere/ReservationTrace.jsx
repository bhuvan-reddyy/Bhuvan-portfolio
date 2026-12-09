import { useState } from "react";
import "./reservation-trace.css";

const steps = [
  {
    room: "Available",
    guestA: "Waiting",
    guestB: "Waiting",
    result: "Two guests want the same room on the same night.",
    action: "Try both bookings",
  },
  {
    room: "Held for Guest A",
    guestA: "Room held",
    guestB: "Room already taken",
    result:
      "Guest A got the room. StaySphere blocked Guest B’s request for the same night.",
    action: "Confirm Guest A’s booking",
  },
  {
    room: "Booked",
    guestA: "Booking confirmed",
    guestB: "Room already taken",
    result:
      "The booking is confirmed. StaySphere also saves a confirmation event for other parts of the system to use.",
    action: "Try again",
  },
];

export default function ReservationTrace() {
  const [index, setIndex] = useState(0);
  const { room, guestA, guestB, result, action } = steps[index];

  return (
    <section
      className="reservation-trace"
      aria-labelledby="reservation-trace-title"
    >
      <div>
        <h4 id="reservation-trace-title">Can two guests book the last room?</h4>
        <p className="reservation-trace-source">
          Interactive example of StaySphere’s booking rules
        </p>
      </div>
      <p className="reservation-trace-detail" aria-live="polite">
        {result}
      </p>
      <dl className="reservation-trace-stages">
        <div>
          <dt>Room</dt>
          <dd>{room}</dd>
        </div>
        <div>
          <dt>Guest A</dt>
          <dd>{guestA}</dd>
        </div>
        <div>
          <dt>Guest B</dt>
          <dd>{guestB}</dd>
        </div>
      </dl>
      <div className="reservation-trace-controls">
        <button
          className="button button-primary"
          type="button"
          onClick={() => setIndex((current) => (current + 1) % steps.length)}
        >
          {action}
        </button>
      </div>
      <details>
        <summary>How StaySphere handles it</summary>
        <p>
          The database allows one reservation per property and night. The
          booking and its confirmation event are saved together when the guest
          confirms.
        </p>
      </details>
    </section>
  );
}
