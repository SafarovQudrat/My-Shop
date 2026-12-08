import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export function RoleRoute({
  route,
  children,
}: {
  route: string;
  children: React.ReactNode;
}) {
  const { canAccessRoute } = useAuth();
  if (!canAccessRoute(route)) return <Navigate to="/" replace />;
  return <>{children}</>;
}
