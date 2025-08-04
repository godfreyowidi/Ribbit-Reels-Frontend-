import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../features/auth/AuthContext";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout"; // Create this if not present

// Pages
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import HomePage from "../pages/HomePage";
import BranchDetailsPage from "../pages/BranchDetailsPage";
import LeavesPage from "../pages/LeavesPage";
import AssignmentsPage from "../pages/AssignmentsPage";
import AdminDashboard from "../pages/AdminDashboard";
import AdminBranchesPage from "../pages/AdminBranchesPage";
import CreateBranchPage from "../pages/CreateBranchPage";
import NotFoundPage from "../pages/NotFoundPage";
import UserLayout from "../layouts/UserLayout";
import UserDashboard from "../pages/UserDashboard";

// Guards
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user?.role === "Admin" ? children : <Navigate to="/login" />;
};

const AppRoutes = () => (
  <Router>
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* User Protected Routes */}
      <Route
        path="/user"
        element={
          <ProtectedRoute>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<UserDashboard />} />
        <Route path="branches/:id" element={<BranchDetailsPage />} />
        <Route path="branches/:id/leaves" element={<LeavesPage />} />
        <Route path="assignments" element={<AssignmentsPage />} />
      </Route>

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="branches" element={<AdminBranchesPage />} />
        <Route path="branches/create" element={<CreateBranchPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Router>
);

export default AppRoutes;
