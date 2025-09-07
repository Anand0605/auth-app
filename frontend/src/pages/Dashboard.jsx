import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/auth/me")
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null));
  }, []);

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
