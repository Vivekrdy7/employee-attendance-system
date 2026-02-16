import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [tab, setTab] = useState("employee"); // employee or manager
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? "/api/auth/register" : "/api/auth/login";

    const payload = { email, password };
    if (isRegistering) {
      payload.name = name;
      payload.department = department;
      payload.role = tab; // Register as selected role
    }

    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, payload);

      if (isRegistering) {
        alert("Registration Successful! Please Login.");
        setIsRegistering(false);
      } else {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        localStorage.setItem("name", res.data.name);

        if (res.data.role === "manager") {
          navigate("/manager");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || err.response?.data || "Operation Failed");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex overflow-hidden">
      {/* Left Side - Brand/Image */}
      <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-primary text-white p-5"
        style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <div className="text-center">
          <h1 className="display-4 fw-bold mb-3">Welcome Back!</h1>
          <p className="lead">Streamline your attendance tracking with our professional solution.</p>
          <img
            src="https://img.freepik.com/free-vector/time-management-concept-illustration_114360-1413.jpg?w=740"
            alt="Attendance"
            className="img-fluid rounded-3 shadow mt-4"
            style={{ maxWidth: "400px", opacity: 0.9 }}
          />
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="col-md-6 d-flex align-items-center justify-content-center bg-white">
        <div className="w-100 p-5" style={{ maxWidth: "500px" }}>

          <h2 className="text-center mb-4 fw-bold text-dark">
            {isRegistering ? `Register as ${tab === "employee" ? "Employee" : "Manager"}` :
              (tab === "employee" ? "Employee Login" : "Manager Login")}
          </h2>

          {/* Tabs */}
          <div className="d-flex justify-content-center mb-4">
            <button
              className={`btn btn-sm px-4 rounded-pill me-2 ${tab === "employee" ? "btn-primary" : "btn-light text-muted"}`}
              onClick={() => setTab("employee")}
            >
              Employee
            </button>
            <button
              className={`btn btn-sm px-4 rounded-pill ${tab === "manager" ? "btn-primary" : "btn-light text-muted"}`}
              onClick={() => setTab("manager")}
            >
              Manager
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            {isRegistering && (
              <>
                <div className="mb-3">
                  <label className="form-label text-secondary">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-person"></i></span>
                    <input
                      className="form-control border-start-0 ps-0 bg-light"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label text-secondary">Department</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-building"></i></span>
                    <select
                      className="form-select border-start-0 ps-0 bg-light"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      required
                    >
                      <option value="">Select Department</option>
                      <option value="IT">IT</option>
                      <option value="HR">HR</option>
                      <option value="Sales">Sales</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div className="mb-3">
              <label className="form-label text-secondary">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope"></i></span>
                <input
                  className="form-control border-start-0 ps-0 bg-light"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label text-secondary">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0"><i className="bi bi-lock"></i></span>
                <input
                  className="form-control border-start-0 ps-0 bg-light"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 shadow-sm"
              style={{ background: "linear-gradient(to right, #667eea, #764ba2)", border: "none" }}
            >
              {isRegistering ? "Register Account" : "Login securely"}
            </button>
          </form>

          <div className="text-center mt-4">
            <span className="text-muted small">
              {isRegistering ? "Already have an account?" : "Don't have an account?"}
            </span>
            <button
              className="btn btn-link btn-sm text-decoration-none fw-bold"
              onClick={() => setIsRegistering(!isRegistering)}
            >
              {isRegistering ? "Login here" : "Register now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
