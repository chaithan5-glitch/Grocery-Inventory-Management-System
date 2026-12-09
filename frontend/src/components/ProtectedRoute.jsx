import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Route guard that ensures the user is authenticated and (optionally)
 * has the required role.
 */
const ProtectedRoute = ({ children, role }) => {
  const { user, token } = useAuth();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect non-admin users who attempt to access admin-only routes
  if (role && user.role !== role) {
    return <Navigate to="/products" replace />;
  }

  return children;
};

export default ProtectedRoute;
