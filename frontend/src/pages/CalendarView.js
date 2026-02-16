import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function CalendarView(){

  const [events,setEvents]=useState([]);
  const token=localStorage.getItem("token");

  useEffect(()=>{
    axios.get("http://localhost:5000/api/attendance/my-history",{
      headers:{Authorization:`Bearer ${token}`}
    }).then(res=>{
      const ev=res.data.map(r=>({
        title:r.status,
        date:r.date,
        color:r.status==="Present"?"green":r.status==="Late"?"orange":"red"
      }));
      setEvents(ev);
    });
  },[]);

  return(
    <>
    <Navbar/>
    <div className="container mt-4">
      <h2>Attendance Calendar</h2>
      <FullCalendar plugins={[dayGridPlugin,interactionPlugin]} initialView="dayGridMonth" events={events}/>
    </div>
    </>
  )
}
