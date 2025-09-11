import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ 1. Check token in URL (Google login callback se aata hai)
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token); // Save JWT
      navigate("/dashboard", { replace: true }); // Clean URL (remove ?token=...)
    }

    // ✅ 2. Fetch logged-in user details
    API.get("/auth/me")
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null));
  }, [navigate]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      {user ? (
        <h1 className="text-2xl">Welcome {user.email}</h1>
      ) : (
        <h1 className="text-xl">Not authorized</h1>
      )}
    </div>
  );
}
