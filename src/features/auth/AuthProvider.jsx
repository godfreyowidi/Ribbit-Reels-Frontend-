import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { jwtDecode } from "jwt-decode";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(null);
  const [userId, setUserId] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (!token) {
      setAuthReady(true);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setRole(decoded.role || decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]);
      setUserId(decoded.sub || decoded.nameid);
    } catch {
      localStorage.removeItem("token");
      setToken(null);
      setRole(null);
      setUserId(null);
    } finally {
      setAuthReady(true);
    }
  }, [token]);

  const login = (jwt) => {
    localStorage.setItem("token", jwt);
    setToken(jwt);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setRole(null);
    setUserId(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        userId,
        authReady,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
