import axios from "axios";
import Navbar from "../components/Navbar";

export default function CheckIn() {

  const token = localStorage.getItem("token");

  const checkin = async () => {
    await axios.post("http://localhost:5000/api/attendance/checkin", {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Checked In!");
  };

  const checkout = async () => {
    await axios.post("http://localhost:5000/api/attendance/checkout", {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Checked Out!");
  };

  return (
    <>
      <Navbar />

      <div className="container text-center mt-5">
        <h2>Mark Attendance</h2>

        <button className="btn btn-success m-3" onClick={checkin}>
          Check In
        </button>

        <button className="btn btn-danger m-3" onClick={checkout}>
          Check Out
        </button>
      </div>
    </>
  );
}
