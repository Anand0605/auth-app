import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    // Token nahi mila → redirect to login
    return <Navigate to="/login" replace />;
  }

  // Token mila → render the protected component
  return children;
}
