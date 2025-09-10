import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import ThreeBackground from "../components/ThreeBackground.jsx";
import { FcGoogle } from "react-icons/fc";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  // ✅ Capture JWT token from URL after Google login
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token); // Store JWT
      navigate("/dashboard"); // Redirect after login
    }
  }, [navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      alert("Registration failed. Try again!");
    }
  };

  const handleGoogleLogin = () => {
    // Redirect to backend Google OAuth
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  return (
    <div className="flex justify-center items-center h-screen relative">
      <ThreeBackground />

      <form
        className="bg-white bg-opacity-80 p-6 rounded shadow w-80 relative z-10"
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl mb-4 text-center font-bold">Register</h2>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2 w-full mb-4 rounded"
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded w-full mb-3 hover:bg-blue-600">
          Register
        </button>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded w-full mb-2 hover:bg-gray-300"
        >
          Already have an account? Login
        </button>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex items-center justify-center border border-gray-300 px-4 py-2 rounded w-full mb-2 hover:bg-gray-100"
        >
          <FcGoogle className="mr-2 text-xl" /> Login with Google
        </button>

        <button
          type="button"
          onClick={() => navigate("/forgot-password")}
          className="text-blue-600 underline w-full text-center"
        >
          Forgot Password?
        </button>
      </form>
    </div>
  );
}
