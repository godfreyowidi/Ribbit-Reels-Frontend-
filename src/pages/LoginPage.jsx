import { useContext, useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../features/auth/AuthContext";
import { login as apiLogin, googleLogin } from "../services/authService";
import { jwtDecode } from "jwt-decode";

const extractRole = (payload) => {
  return (
    payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ||
    payload.role ||
    payload["role"] ||
    null
  );
};

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const { login: authContextLogin } = useContext(AuthContext);

  const handleGoogleCredential = useCallback(
    async (response) => {
      console.log("📥 Google credential response:", response);
      const idToken = response?.credential;

      if (!idToken) {
        setError("Google login failed. Invalid response.");
        return;
      }

      try {
        const res = await googleLogin(idToken);
        const token = res?.data?.token;

        if (token) {
          authContextLogin(token);
          const payload = jwtDecode(token);
          const role = extractRole(payload);

          if (role?.toLowerCase() === "admin") {
            navigate("/admin");
          } else {
            navigate("/user");
          }
        } else {
          setError("Google login failed. No token received.");
        }
      } catch (err) {
        console.error("❌ Google login failed:", err);
        setError("Google login failed. Please try again.");
      }
    },
    [authContextLogin, navigate]
  );

  useEffect(() => {
    if (window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleGoogleCredential,
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleSignInButton"),
        { theme: "outline", size: "large", type: "standard" }
      );
    } else {
      console.error("❌ Google API not found");
    }
  }, [handleGoogleCredential]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await apiLogin({
        email: form.email,
        password: form.password,
      });

      const token = response?.data?.token;
      if (token) {
        authContextLogin(token);
        const payload = jwtDecode(token);
        const role = extractRole(payload);

        if (role?.toLowerCase() === "admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
      } else {
        setError("Login failed. No token received.");
      }
    } catch (err) {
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
        <h2 className="text-3xl font-semibold text-center mb-6 text-green-700">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          {error && (
            <p className="text-red-500 text-sm" aria-live="polite">
              {error}
            </p>
          )}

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

        <p className="mt-6 text-center text-sm text-gray-600">
          Not registered?{" "}
          <Link to="/register" className="text-green-600 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
