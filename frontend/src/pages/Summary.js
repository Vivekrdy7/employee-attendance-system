import { useEffect, useState } from "react";
import axios from "axios";

export default function Summary() {
  const [sum, setSum] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/attendance/summary", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => setSum(res.data));
  }, []);

  return (
    <div className="container text-center mt-5">
      <h2>Monthly Summary</h2>
      <h4>Present: {sum.present}</h4>
      <h4>Late: {sum.late}</h4>
      <h4>Absent: {sum.absent}</h4>
    </div>
  );
}
