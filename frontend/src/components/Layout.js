import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Layout({ children }) {
    const navigate = useNavigate();
    const role = localStorage.getItem("role");
    const [showSidebar, setShowSidebar] = useState(true);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="d-flex" style={{ minHeight: "100vh" }}>
            {/* Sidebar */}
            <div
                className={`bg-dark text-white p-3 ${showSidebar ? "" : "d-none d-md-block"}`}
                style={{ width: "250px", minHeight: "100vh", transition: "all 0.3s" }}
            >
                <h4 className="text-center mb-4 border-bottom pb-3">
                    <i className="bi bi-calendar-check me-2"></i> Attendance
                </h4>

                <ul className="nav flex-column">
                    {role === "employee" && (
                        <>
                            <li className="nav-item mb-2">
                                <Link to="/dashboard" className="nav-link text-white">
                                    <i className="bi bi-speedometer2 me-2"></i> Dashboard
                                </Link>
                            </li>
                            <li className="nav-item mb-2">
                                <Link to="/history" className="nav-link text-white">
                                    <i className="bi bi-clock-history me-2"></i> My History
                                </Link>
                            </li>
                        </>
                    )}

                    {role === "manager" && (
                        <>
                            <li className="nav-item mb-2">
                                <Link to="/manager" className="nav-link text-white">
                                    <i className="bi bi-speedometer2 me-2"></i> Dashboard
                                </Link>
                            </li>
                            <li className="nav-item mb-2">
                                <Link to="/attendance-view" className="nav-link text-white">
                                    <i className="bi bi-people me-2"></i> Attendance View
                                </Link>
                            </li>
                            <li className="nav-item mb-2">
                                <Link to="/reports" className="nav-link text-white">
                                    <i className="bi bi-file-earmark-bar-graph me-2"></i> Reports
                                </Link>
                            </li>
                        </>
                    )}
                </ul>

                <div className="mt-auto pt-4 border-top">
                    <button onClick={handleLogout} className="btn btn-outline-danger w-100">
                        <i className="bi bi-box-arrow-right me-2"></i> Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow-1 bg-light">
                {/* Navbar */}
                <nav className="navbar navbar-expand-lg navbar-white bg-white shadow-sm px-4">
                    <button className="btn btn-link link-dark d-md-none" onClick={() => setShowSidebar(!showSidebar)}>
                        <i className="bi bi-list fs-3"></i>
                    </button>
                    <span className="navbar-brand ms-2 fw-bold text-primary">
                        {role === "manager" ? "Manager Portal" : "Employee Portal"}
                    </span>
                    <div className="ms-auto d-flex align-items-center">
                        <div className="me-3 text-end d-none d-sm-block">
                            <div className="fw-bold">{localStorage.getItem("name") || "User"}</div>
                            <small className="text-muted text-capitalize">{role}</small>
                        </div>
                        <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
                            {(localStorage.getItem("name") || "U").charAt(0).toUpperCase()}
                        </div>
                    </div>
                </nav>

                {/* Page Content */}
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    );
}
