import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute, RoleRoute } from "@/components/layout/ProtectedRoute";
import { LoginPage } from "@/pages/LoginPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { BranchesPage } from "@/pages/BranchesPage";
import { EmployeesPage } from "@/pages/EmployeesPage";
import { DevicesPage } from "@/pages/DevicesPage";
import { CatalogPage } from "@/pages/CatalogPage";
import { TransactionsPage } from "@/pages/TransactionsPage";
import { DebtorsPage } from "@/pages/DebtorsPage";
import { ReportsPage } from "@/pages/ReportsPage";
import { SettingsPage } from "@/pages/SettingsPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

function GuestRoute() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <LoginPage />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<GuestRoute />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route index element={<DashboardPage />} />
                <Route
                  path="branches"
                  element={
                    <RoleRoute route="/branches">
                      <BranchesPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="employees"
                  element={
                    <RoleRoute route="/employees">
                      <EmployeesPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="devices"
                  element={
                    <RoleRoute route="/devices">
                      <DevicesPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="catalog"
                  element={
                    <RoleRoute route="/catalog">
                      <CatalogPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="transactions"
                  element={
                    <RoleRoute route="/transactions">
                      <TransactionsPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="debtors"
                  element={
                    <RoleRoute route="/debtors">
                      <DebtorsPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="reports"
                  element={
                    <RoleRoute route="/reports">
                      <ReportsPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="settings"
                  element={
                    <RoleRoute route="/settings">
                      <SettingsPage />
                    </RoleRoute>
                  }
                />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
