import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthed, checking } = useAuth();

  if (checking) return <div className="page-loading">Loading…</div>;
  if (!isAuthed) return <Navigate to="/login" replace />;

  return children;
}
