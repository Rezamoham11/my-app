import { UserContext } from "../../context/UserContext";
import { useContext } from "react";
import { Navigate, useNavigate } from "react-router-dom";
export default function ProtectedGuest({ children }) {
  const { user } = useContext(UserContext);
  if (user) {
    return <Navigate to="/user-dashboard" replace />;
  }
  return children;
}
