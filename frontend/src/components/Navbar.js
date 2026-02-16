import { Link } from "react-router-dom";

export default function Navbar() {
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <h4 className="text-white">Attendance System</h4>

      <div>
        {role === "employee" && (
          <>
            <Link className="btn btn-light mx-2" to="/dashboard">Dashboard</Link>
            <Link className="btn btn-light mx-2" to="/history">History</Link>
            <Link className="btn btn-light mx-2" to="/summary">Summary</Link>
          </>
        )}

        {role === "manager" && (
          <Link className="btn btn-warning mx-2" to="/manager">Manager Panel</Link>
        )}

        <button className="btn btn-danger mx-2" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
