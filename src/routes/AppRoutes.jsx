import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

// Layouts
import AuthLayout from "../layouts/AuthLayout";
import UserLayout from "../layouts/UserLayout";
import AdminLayout from "../layouts/AdminLayout";

// Pages
import LoginPage from "../pages/LoginPage";
import UserDashboard from "../pages/UserDashboard";
import BranchesPage from "../pages/BranchesPage";
import ProgressPage from "../pages/ProgressPage";
import AdminDashboard from "../pages/AdminDashboard";
import AdminBranchesPage from "../pages/AdminBranchesPage";
import AdminLeavesPage from "../pages/AdminLeavesPage";
import NotFoundPage from "../pages/NotFoundPage";

export const router = createBrowserRouter([
  // Public Auth Routes
  {
    path: "/login",
    element: <AuthLayout />,
    children: [
      { index: true, element: <LoginPage /> },
    ],
  },

  // Protected User Routes
  {
    path: "/user",
    element: <ProtectedRoute />, // Checks if user is authenticated
    children: [
      {
        path: "",
        element: <UserLayout />,
        children: [
          { index: true, element: <UserDashboard /> },
          { path: "branches", element: <BranchesPage /> },
          { path: "progress", element: <ProgressPage /> },
        ],
      },
    ],
  },

  // Protected Admin Routes
  {
    path: "/admin",
    element: <AdminRoute />, // Checks if user is admin
    children: [
      {
        path: "",
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: "branches", element: <AdminBranchesPage /> },
          { path: "leaves", element: <AdminLeavesPage /> },
        ],
      },
    ],
  },

  // Fallback
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
