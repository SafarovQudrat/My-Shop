import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { mockUsers, MOCK_PASSWORD } from "@/mock/users";
import type { User, UserRole } from "@/types";

interface AuthContextValue {
  user: User | null;
  selectedBranchId: string | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  setSelectedBranchId: (branchId: string) => void;
  hasPermission: (permissionId: string) => boolean;
  canAccessRoute: (route: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const ROUTE_PERMISSIONS: Record<string, UserRole[]> = {
  "/": ["super_admin", "branch_manager", "accountant", "cashier"],
  "/branches": ["super_admin"],
  "/employees": ["super_admin", "branch_manager"],
  "/devices": ["super_admin", "branch_manager"],
  "/catalog": ["super_admin", "branch_manager"],
  "/transactions": ["super_admin", "branch_manager", "accountant", "cashier"],
  "/debtors": ["super_admin", "branch_manager", "accountant"],
  "/reports": ["super_admin", "branch_manager", "accountant"],
  "/settings": ["super_admin"],
};

const PERMISSION_MAP: Record<string, UserRole[]> = {
  view_dashboard: ["super_admin", "branch_manager", "accountant", "cashier"],
  manage_branches: ["super_admin"],
  manage_employees: ["super_admin", "branch_manager"],
  manage_devices: ["super_admin", "branch_manager"],
  manage_catalog: ["super_admin", "branch_manager"],
  view_transactions: ["super_admin", "branch_manager", "accountant", "cashier"],
  manage_debtors: ["super_admin", "branch_manager", "accountant"],
  view_reports: ["super_admin", "branch_manager", "accountant"],
  manage_settings: ["super_admin"],
  process_refunds: ["super_admin", "branch_manager"],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("corepos_user");
    return stored ? (JSON.parse(stored) as User) : null;
  });
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(
    () => localStorage.getItem("corepos_branch") ?? "b1",
  );

  const login = useCallback(async (username: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500));
    const found = mockUsers.find(
      (u) => u.username === username && password === MOCK_PASSWORD,
    );
    if (!found) return false;

    localStorage.setItem("corepos_token", "mock-jwt-token");
    localStorage.setItem("corepos_user", JSON.stringify(found));
    setUser(found);
    if (found.branchId) {
      setSelectedBranchId(found.branchId);
      localStorage.setItem("corepos_branch", found.branchId);
    }
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("corepos_token");
    localStorage.removeItem("corepos_user");
    setUser(null);
  }, []);

  const hasPermission = useCallback(
    (permissionId: string) => {
      if (!user) return false;
      const allowed = PERMISSION_MAP[permissionId];
      return allowed?.includes(user.role) ?? false;
    },
    [user],
  );

  const canAccessRoute = useCallback(
    (route: string) => {
      if (!user) return false;
      const allowed = ROUTE_PERMISSIONS[route];
      return allowed?.includes(user.role) ?? false;
    },
    [user],
  );

  const value = useMemo(
    () => ({
      user,
      selectedBranchId,
      isAuthenticated: !!user,
      login,
      logout,
      setSelectedBranchId: (id: string) => {
        setSelectedBranchId(id);
        localStorage.setItem("corepos_branch", id);
      },
      hasPermission,
      canAccessRoute,
    }),
    [user, selectedBranchId, login, logout, hasPermission, canAccessRoute],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function getRoleLabel(role: UserRole): string {
  const labels: Record<UserRole, string> = {
    super_admin: "Super Admin",
    branch_manager: "Branch Manager",
    accountant: "Accountant",
    cashier: "Cashier",
  };
  return labels[role];
}
