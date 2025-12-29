import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AdminAuthContext } from "../context/AdminAuthContext";

import AdminLayout from "../layouts/AdminLayout";
import AdminLogin from "../pages/AdminLogin";
import Dashboard from "../pages/Dashboard";
import CRM from "../pages/CRM";
import SmartGallery from "../pages/SmartGallery";
import Finance from "../pages/Finance";
import Calendar from "../pages/Calendar";

function AdminRoutes() {
  const { isAuthenticated } = useContext(AdminAuthContext);

  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          isAuthenticated ? <AdminLayout /> : <Navigate to="/admin/login" />
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="crm" element={<CRM />} />
        <Route path="gallery" element={<SmartGallery />} />
        <Route path="finance" element={<Finance />} />
        <Route path="calendar" element={<Calendar />} />
      </Route>
    </Routes>
  );
}

export default AdminRoutes;
