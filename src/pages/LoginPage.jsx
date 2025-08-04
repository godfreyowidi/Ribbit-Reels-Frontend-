import { useContext, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../features/auth/AuthContext";
import { login as apiLogin, googleLogin } from "../services/authService";
import { jwtDecode } from "jwt-decode";

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const { login: authContextLogin } = useContext(AuthContext);

  const handleGoogleCredential = useCallback(async (response) => {
    console.log("📥 Google credential response:", response);
    const idToken = response?.credential;

    if (!idToken) {
      console.error("❌ No ID token found in Google response");
      setError("Google login failed. Invalid response.");
      return;
    }

    try {
      const res = await googleLogin({ idToken });
      const token = res?.data?.token;

      if (token) {
        console.log("✅ Google login token received");
        authContextLogin(token);
        const payload = jwtDecode(token);
        const role = payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
        const path = role === "Admin" ? "/admin" : "/user";
        console.log("🔀 Navigating to:", path);
        navigate(path);
      } else {
        console.error("❌ Google login failed. No token received.");
        setError("Google login failed. No token received.");
      }
    } catch (err) {
      console.error("❌ Google login failed:", err);
      setError("Google login failed. Please try again.");
    }
  }, [authContextLogin, navigate]);

  useEffect(() => {
    if (window.google && window.google.accounts.id) {
      console.log("✅ Google API loaded");
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleGoogleCredential,
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleSignInButton"),
        {
          theme: "outline",
          size: "large",
          type: "standard",
        }
      );
    } else {
      console.error("❌ Google API not found on window.google.accounts.id");
    }
  }, [handleGoogleCredential]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await apiLogin(form);
      const token = response?.data?.token;

      if (token) {
        console.log("✅ Login successful. Token received.");
        authContextLogin(token);
        const payload = jwtDecode(token);
        const role = payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
        const path = role === "Admin" ? "/admin" : "/user";
        console.log("🔀 Navigating to:", path);
        navigate(path);
      } else {
        console.error("❌ Login failed. No token received.");
        setError("Login failed. No token received.");
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      if (err.response?.status === 404) {
        setError(`User with email "${form.email}" does not exist.`);
      } else if (err.response?.status === 401) {
        setError("Invalid password.");
      } else {
        setError("Login failed. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-semibold text-center mb-6 text-green-700">Welcome Back</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <div id="googleSignInButton" className="flex justify-center"></div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
