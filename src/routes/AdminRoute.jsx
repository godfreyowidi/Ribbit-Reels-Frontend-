import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../features/auth/AuthContext";

const AdminRoute = () => {
  const { token, role } = useContext(AuthContext);

  if (!token) return <Navigate to="/" replace />;
  if (role !== "Admin") return <Navigate to="/user" replace />;

  return <Outlet />;
};

export default AdminRoute;
