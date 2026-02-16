import { useState } from "react";
import axios from "axios";

export default function Reports() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [employeeId, setEmployeeId] = useState("");

    const token = localStorage.getItem("token");

    const handleExport = async () => {
        if (!startDate || !endDate) {
            alert("Please select a date range");
            return;
        }

        try {
            const params = new URLSearchParams({ startDate, endDate });
            if (employeeId) params.append("employeeId", employeeId);

            // Trigger download
            const response = await axios.get(`http://localhost:5000/api/report/csv?${params.toString()}`, {
                headers: { Authorization: `Bearer ${token}` },
                responseType: 'blob', // Important
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'attendance_report.csv');
            document.body.appendChild(link);
            link.click();
            link.remove();

        } catch (err) {
            console.error(err);
            alert("Failed to export report");
        }
    };

    return (
        <div className="container-fluid">
            <h2 className="mb-4">Attendance Reports</h2>

            <div className="card shadow-sm" style={{ maxWidth: "600px" }}>
                <div className="card-body">
                    <h5 className="card-title mb-4">Export Data</h5>

                    <div className="mb-3">
                        <label className="form-label">Date Range</label>
                        <div className="input-group">
                            <input
                                type="date"
                                className="form-control"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                            <span className="input-group-text">to</span>
                            <input
                                type="date"
                                className="form-control"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label">Employee ID (Optional)</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Employee ID"
                            value={employeeId}
                            onChange={(e) => setEmployeeId(e.target.value)}
                        />
                        <div className="form-text">Leave blank to export for all employees</div>
                    </div>

                    <button className="btn btn-success w-100" onClick={handleExport}>
                        <i className="bi bi-file-earmark-spreadsheet me-2"></i> Export CSV
                    </button>
                </div>
            </div>
        </div>
    );
}
