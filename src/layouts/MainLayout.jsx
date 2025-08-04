import React from "react";
import { Outlet, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../features/auth/AuthContext";

const MainLayout = () => {
  const { role, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🌿 Ribbit Reels</h1>
        <nav className="space-x-4">
          <Link to="/">Home</Link>
          <Link to="/branches">Branches</Link>
          <Link to="/progress">Progress</Link>

          {role === "Admin" && (
            <>
              <Link to="/admin/branches">Manage Branches</Link>
              <Link to="/admin/leaves">Manage Leaves</Link>
            </>
          )}
          <button onClick={logout} className="ml-4 text-red-500">
            Logout
          </button>
        </nav>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
