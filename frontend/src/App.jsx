
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import AdminDashboard from "./pages/AdminDashboard";
import DashboardSection from "./components/admin/AdminDashboardSection";
import UsersSection from "./components/admin/ManageUsers";
import ContactSection from "./components/admin/ContactMessages";
import ManageDestinations from "./components/admin/ManageDestinations";
import ManageHotels from "./components/admin/ManageHotels";
import ManageGeneratedItineraries from "./components/admin/ManageGeneratedItineraries";

import NotFound from "./pages/NotFound";

const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return token && role === "admin"
    ? children
    : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Routes>
      {/* Public User Dashboard */}
      <Route path="/" element={<Dashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Admin Login */}
      <Route path="/login" element={<Login />} />

      {/* Protected Admin Dashboard */}
      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      >
        <Route index element={<DashboardSection />} />
        <Route path="users" element={<UsersSection />} />
        <Route path="messages" element={<ContactSection />} />
        <Route path="destinations" element={<ManageDestinations />} />
        <Route path="hotels" element={<ManageHotels />} />
        <Route
          path="generated-itineraries"
          element={<ManageGeneratedItineraries />}
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
