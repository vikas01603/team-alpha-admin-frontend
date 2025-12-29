import EventCalendar from "../components/calendar/EventCalendar";
import BookingList from "../components/calendar/BookingList";

function Calendar() {
  return (
    <div>
      <h1>Calendar & Scheduling</h1>

      <div className="calendar-grid">
        <EventCalendar />
        <BookingList />
      </div>
    </div>
  );
}

export default Calendar;
