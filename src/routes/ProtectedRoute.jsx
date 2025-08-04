import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../features/auth/AuthContext";

const ProtectedRoute = ({ role, children }) => {
  const { token, role: userRole, authReady } = useContext(AuthContext);
  console.log("ProtectedRoute — Required:", role, "UserRole:", userRole);


  if (!authReady) {
    // Optionally show loading spinner here
    return null;
  }

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (role && userRole !== role) {
    return <Navigate to="/" replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
