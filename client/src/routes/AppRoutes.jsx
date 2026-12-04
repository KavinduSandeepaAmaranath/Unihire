import { Routes, Route, Navigate } from "react-router-dom";
import StudentLogin from "../pages/StudentLogin";
import EmployerLogin from "../pages/EmployerLogin";
import AdminLogin from "../pages/AdminLogin";
import StudentSignup from "../pages/StudentSignup";
import EmployerSignup from "../pages/EmployerSignup";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/student/login" replace />} />
      <Route path="/student/login" element={<StudentLogin />} />
      <Route path="/student/signup" element={<StudentSignup />} />
      <Route path="/employer/login" element={<EmployerLogin />} />
      <Route path="/employer/signup" element={<EmployerSignup />} />
      <Route path="/admin/login" element={<AdminLogin />} />
    </Routes>
  );
}