import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  // Optional: role check (simple version)
  if (role) {
    const userRole = localStorage.getItem("role");
    if (userRole !== role) {
      return <Navigate to="/login" />;
    }
  }

  return children;
}

export default ProtectedRoute;