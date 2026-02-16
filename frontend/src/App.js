import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import ManagerDashboard from "./pages/ManagerDashboard";
import AttendanceView from "./pages/AttendanceView";
import Reports from "./pages/Reports";
import Layout from "./components/Layout";
import "./App.css";

// Helper to wrap components in Layout
const LayoutWrapper = ({ children }) => <Layout>{children}</Layout>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Employee Routes */}
        <Route path="/dashboard" element={<LayoutWrapper><Dashboard /></LayoutWrapper>} />
        <Route path="/history" element={<LayoutWrapper><History /></LayoutWrapper>} />

        {/* Manager Routes */}
        <Route path="/manager" element={<LayoutWrapper><ManagerDashboard /></LayoutWrapper>} />
        <Route path="/attendance-view" element={<LayoutWrapper><AttendanceView /></LayoutWrapper>} />
        <Route path="/reports" element={<LayoutWrapper><Reports /></LayoutWrapper>} />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
