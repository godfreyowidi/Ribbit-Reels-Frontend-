import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { register, register_admin } from "../services/authService";

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAdminRegistration = location.pathname.includes("/admin");

  const [form, setForm] = useState({
    email: "",
    displayName: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const requestData = {
        email: form.email,
        displayName: form.displayName,
        password: form.password,
        confirmPassword: form.confirmPassword,
      };

      if (isAdminRegistration) {
        await register_admin(requestData);
      } else {
        await register(requestData);
      }

      navigate("/login");
    } catch (err) {
      console.error("Registration failed", err);
      setError("Failed to register. Try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow mt-10">
      <h1 className="text-2xl font-bold mb-4">
        {isAdminRegistration ? "Create an Admin Account" : "Create an Account"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Display Name</label>
          <input
            type="text"
            name="displayName"
            value={form.displayName}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {isAdminRegistration ? "Register Admin" : "Register"}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
