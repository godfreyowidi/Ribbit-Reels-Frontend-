import React, { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    token: null,
    user: null,
    role: null,
    email: null,
    name: null,
  });

  const [authReady, setAuthReady] = useState(false);

  const extractClaims = (token) => {
    const decoded = jwtDecode(token);
    return {
      token,
      user: decoded.sub,
      email: decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"],
      name: decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"],
      role: decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"],
    };
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const userData = extractClaims(token);
        setAuth(userData);
      } catch (err) {
        console.error("Invalid token:", err);
        localStorage.removeItem("token");
      }
    }
    setAuthReady(true);
  }, []);

  const login = (token) => {
    try {
      localStorage.setItem("token", token);
      const userData = extractClaims(token);
      setAuth(userData);
    } catch (err) {
      console.error("Token decoding failed:", err);
      localStorage.removeItem("token");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAuth({
      token: null,
      user: null,
      role: null,
      email: null,
      name: null,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        ...auth,
        isAuthenticated: !!auth.token,
        login,
        logout,
        authReady,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
