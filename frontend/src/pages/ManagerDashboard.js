import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function ManagerDashboard() {
  const [data, setData] = useState({
    totalEmployees: 0,
    todayStats: { present: 0, absent: 0, late: 0, halfDay: 0 },
    weeklyTrend: {},
    absentEmployees: []
  });
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dashboard/manager", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Prepare chart data
  const barData = {
    labels: Object.keys(data.weeklyTrend || {}),
    datasets: [
      {
        label: "Present",
        data: Object.values(data.weeklyTrend || {}).map(d => d.present),
        backgroundColor: "rgba(25, 135, 84, 0.7)",
      },
      {
        label: "Late",
        data: Object.values(data.weeklyTrend || {}).map(d => d.late),
        backgroundColor: "rgba(255, 193, 7, 0.7)",
      },
      {
        label: "My/Half Day",
        data: Object.values(data.weeklyTrend || {}).map(d => d.halfDay),
        backgroundColor: "rgba(253, 126, 20, 0.7)",
      },
    ],
  };

  const doughnutData = {
    labels: ["Present", "Absent", "Late", "Half Day"],
    datasets: [
      {
        data: [
          data.todayStats.present,
          data.todayStats.absent,
          data.todayStats.late,
          data.todayStats.halfDay
        ],
        backgroundColor: ["#198754", "#dc3545", "#ffc107", "#fd7e14"],
        borderColor: ["#ffffff", "#ffffff", "#ffffff", "#ffffff"],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Manager Dashboard</h2>
        <span className="badge bg-primary fs-6">Total Employees: {data.totalEmployees}</span>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card text-white bg-success p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Present Today</h6>
                <h2 className="mb-0 fw-bold">{data.todayStats.present}</h2>
              </div>
              <i className="bi bi-check-circle fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-danger p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Absent Today</h6>
                <h2 className="mb-0 fw-bold">{data.todayStats.absent}</h2>
              </div>
              <i className="bi bi-x-circle fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-warning p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Late Arrivals</h6>
                <h2 className="mb-0 fw-bold">{data.todayStats.late}</h2>
              </div>
              <i className="bi bi-alarm fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-info p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Half Days</h6>
                <h2 className="mb-0 fw-bold">{data.todayStats.halfDay}</h2>
              </div>
              <i className="bi bi-hourglass-split fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="row g-4 mb-4">
        <div className="col-md-8">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="mb-3 fw-bold">Weekly Attendance Trend</h5>
            <div style={{ position: "relative", height: "300px" }}>
              <Bar
                data={barData}
                options={{ responsive: true, maintainAspectRatio: false }}
              />
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="mb-3 fw-bold">Today's Overview</h5>
            <div style={{ position: "relative", height: "250px", display: "flex", justifyContent: "center" }}>
              <Doughnut
                data={doughnutData}
                options={{ responsive: true, maintainAspectRatio: false }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Absent Employees List */}
      <div className="card shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold text-danger">Absent Employees Today</h5>
        </div>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4">Name</th>
                <th>Email</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {data.absentEmployees && data.absentEmployees.map(emp => (
                <tr key={emp._id}>
                  <td className="ps-4 fw-bold">{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                </tr>
              ))}
              {(!data.absentEmployees || data.absentEmployees.length === 0) && (
                <tr>
                  <td colSpan="3" className="text-center py-4 text-muted">No absent employees today! 🎉</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
