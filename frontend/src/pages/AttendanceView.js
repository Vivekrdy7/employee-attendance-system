import { useState, useEffect } from "react";
import axios from "axios";

export default function AttendanceView() {
    const [records, setRecords] = useState([]);
    const [filters, setFilters] = useState({ date: "", employeeId: "", status: "" });
    const [employees, setEmployees] = useState([]); // Could fetch list of employees to populate dropdown

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchRecords();
        // fetchEmployees(); // To be implemented if we have an endpoint for list of employees
    }, []);

    const fetchRecords = async () => {
        try {
            const params = new URLSearchParams(filters);
            // Remove empty filters
            Object.keys(filters).forEach(key => !filters[key] && params.delete(key));

            const res = await axios.get(`http://localhost:5000/api/attendance/all?${params.toString()}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRecords(res.data);
        } catch (err) {
            console.error(err);
            alert("Failed to fetch records");
        }
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="container-fluid">
            <h2 className="mb-4">Attendance Records</h2>

            {/* Filters */}
            <div className="card p-3 mb-4">
                <div className="row g-3">
                    <div className="col-md-3">
                        <label className="form-label">Date</label>
                        <input
                            type="date"
                            className="form-control"
                            name="date"
                            value={filters.date}
                            onChange={handleFilterChange}
                        />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Status</label>
                        <select
                            className="form-select"
                            name="status"
                            value={filters.status}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Statuses</option>
                            <option value="Present">Present</option>
                            <option value="Late">Late</option>
                            <option value="Half Day">Half Day</option>
                            <option value="Absent">Absent</option> {/* Note: Absent records might not exist unless generated */}
                        </select>
                    </div>
                    <div className="col-md-3 d-flex align-items-end">
                        <button className="btn btn-primary w-100" onClick={fetchRecords}>
                            <i className="bi bi-filter me-2"></i> Apply Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="card shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="ps-4">Employee</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Check In</th>
                                    <th>Check Out</th>
                                    <th>Work Hours</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.length > 0 ? records.map(r => (
                                    <tr key={r._id}>
                                        <td className="ps-4">
                                            <div className="fw-bold">{r.userId?.name || "Unknown"}</div>
                                            <small className="text-muted">{r.userId?.email}</small>
                                        </td>
                                        <td>{r.date}</td>
                                        <td>
                                            <span className={`badge rounded-pill px-3 py-2 
                                        ${r.status === 'Present' ? 'badge-present' :
                                                    r.status === 'Late' ? 'badge-late' :
                                                        r.status === 'Half Day' ? 'badge-half' : 'badge-absent'}`
                                            }>
                                                {r.status}
                                            </span>
                                        </td>
                                        <td>{r.checkIn}</td>
                                        <td>{r.checkOut || "-"}</td>
                                        <td>{r.workHours}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4 text-muted">No records found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
