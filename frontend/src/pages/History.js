import { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction"; // needed for dayClick
import axios from "axios";

export default function History() {
  const [events, setEvents] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      // Fetch all history for simplicity, or add month/year params if needed
      const res = await axios.get("http://localhost:5000/api/attendance/history", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const mappedEvents = res.data.map(r => {
        let color = "#3788d8"; // Default
        if (r.status === "Present") color = "#198754"; // Green
        if (r.status === "Late") color = "#ffc107"; // Yellow
        if (r.status === "Half Day") color = "#fd7e14"; // Orange
        if (r.status === "Absent") color = "#dc3545"; // Red

        return {
          title: `${r.status} (${r.workHours}h)`,
          date: r.date,
          color: color,
          textColor: r.status === "Late" ? "black" : "white",
          extendedProps: {
            checkIn: r.checkIn,
            checkOut: r.checkOut || "N/A"
          }
        };
      });

      setEvents(mappedEvents);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEventClick = (info) => {
    alert(`
      Date: ${info.event.startStr}
      Status: ${info.event.title}
      Check In: ${info.event.extendedProps.checkIn}
      Check Out: ${info.event.extendedProps.checkOut}
    `);
  };

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Attendance History</h2>
      <div className="card shadow-sm p-3">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events}
          eventClick={handleEventClick}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,dayGridWeek'
          }}
          height="auto"
          contentHeight="auto"
          aspectRatio={1.8}
        />
      </div>
    </div>
  );
}
