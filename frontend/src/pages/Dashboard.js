import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState({ stats: {}, last7: [] });
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name") || "Employee";

  // New state to prevent double clicking
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = () => {
    axios.get("http://localhost:5000/api/dashboard/employee", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  };

  const handleAttendance = async (type) => {
    setLoading(true);
    try {
      const endpoint = type === "checkin" ? "/api/attendance/checkin" : "/api/attendance/checkout";
      await axios.post(`http://localhost:5000${endpoint}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(`${type === "checkin" ? "Checked In" : "Checked Out"} Successfully!`);
      fetchDashboardData(); // Refresh data
    } catch (err) {
      alert(err.response?.data?.message || "Action Failed");
    } finally {
      setLoading(false);
    }
  };

  const todayStatus = data.todayStatus || "Not Checked In";
  const isCheckedIn = todayStatus === "Checked In";
  const isCheckedOut = todayStatus === "Checked Out";

  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-0">Hi, {name}</h2>
          <p className="text-muted">Here's your attendance overview for this month.</p>
        </div>
        <div>
          {/* Quick Actions */}
          {!isCheckedOut && (
            !isCheckedIn ? (
              <button
                className="btn btn-success btn-lg shadow-sm"
                onClick={() => handleAttendance("checkin")}
                disabled={loading}
              >
                <i className="bi bi-box-arrow-in-right me-2"></i>
                {loading ? "Processing..." : "Check In"}
              </button>
            ) : (
              <button
                className="btn btn-warning btn-lg shadow-sm text-white"
                onClick={() => handleAttendance("checkout")}
                disabled={loading}
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                {loading ? "Processing..." : "Check Out"}
              </button>
            )
          )}
          {isCheckedOut && (
            <button className="btn btn-secondary btn-lg disabled">
              <i className="bi bi-check-circle me-2"></i> Completed for Today
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Present Days</h6>
                <h2 className="mb-0 fw-bold">{data.stats?.present || 0}</h2>
              </div>
              <i className="bi bi-calendar-check fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-warning p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Late Arrivals</h6>
                <h2 className="mb-0 fw-bold">{data.stats?.late || 0}</h2>
              </div>
              <i className="bi bi-alarm fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-dark p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Half Days</h6>
                <h2 className="mb-0 fw-bold">{data.stats?.halfDay || 0}</h2>
              </div>
              <i className="bi bi-hourglass-split fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-info p-3 h-100">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="opacity-75">Total Hours</h6>
                <h2 className="mb-0 fw-bold">{data.stats?.totalHours || 0}</h2>
              </div>
              <i className="bi bi-clock-history fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold">Recent Activity</h5>
        </div>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4">Date</th>
                <th>Status</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Hours</th>
              </tr>
            </thead>
            <tbody>
              {data.last7 && data.last7.map((record) => (
                <tr key={record._id}>
                  <td className="ps-4 text-muted">{record.date}</td>
                  <td>
                    <span className={`badge rounded-pill px-3 py-2 
                                    ${record.status === 'Present' ? 'badge-present' :
                        record.status === 'Late' ? 'badge-late' :
                          record.status === 'Half Day' ? 'badge-half' : 'badge-absent'}`
                    }>
                      {record.status}
                    </span>
                  </td>
                  <td>{record.checkIn}</td>
                  <td>{record.checkOut || "-"}</td>
                  <td>{record.workHours || "-"}</td>
                </tr>
              ))}
              {(!data.last7 || data.last7.length === 0) && (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">No recent activity found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
