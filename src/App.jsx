import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboard from "./pages/AdminDashboard";
import CreateBranchPage from "./pages/CreateBranchPage";
import BranchesPage from "./pages/BranchesPage";
import BranchDetailsPage from "./pages/BranchDetailsPage";
import LeafDetailsPage from "./pages/LeafDetailsPage";
import UserDashboard from "./pages/UserDashboard";

function DebugRouter() {
  const location = useLocation();
  console.log("🔍 Current Path:", location.pathname);
  return null;
}

function App() {
  return (
    <Router>
      <DebugRouter />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/register/admin" element={<RegisterPage />} />

        {/* Admin Routes (all protected) */}
        <Route element={<ProtectedRoute role="Admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/branches/create" element={<CreateBranchPage />} />
          <Route path="/admin/branches" element={<BranchesPage />} />
          <Route path="/admin/branches/:branchId" element={<BranchDetailsPage />} />
          <Route path="/admin/branches/:branchId/leaves/:leafId" element={<LeafDetailsPage />} />
        </Route>

        {/* User Routes (all protected) */}
        <Route element={<ProtectedRoute role="User" />}>
          <Route
            path="/user"
            element={
              <UserDashboard
              />
            }
          />
          <Route path="/leaf/:leafId" element={<LeafDetailsPage />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
