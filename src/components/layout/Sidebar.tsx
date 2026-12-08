import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Users,
  Monitor,
  Package,
  Receipt,
  BookOpen,
  BarChart3,
  Settings,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, route: "/" },
  { to: "/branches", label: "Branches", icon: Building2, route: "/branches" },
  { to: "/employees", label: "Employees", icon: Users, route: "/employees" },
  { to: "/devices", label: "Devices", icon: Monitor, route: "/devices" },
  { to: "/catalog", label: "Catalog", icon: Package, route: "/catalog" },
  { to: "/transactions", label: "Transactions", icon: Receipt, route: "/transactions" },
  { to: "/debtors", label: "Debtors Book", icon: BookOpen, route: "/debtors" },
  { to: "/reports", label: "Reports", icon: BarChart3, route: "/reports" },
  { to: "/settings", label: "Settings", icon: Settings, route: "/settings" },
];

export function Sidebar() {
  const { canAccessRoute } = useAuth();
  const visibleItems = navItems.filter((item) => canAccessRoute(item.route));

  return (
    <aside className="flex h-full w-64 flex-col border-r bg-card">
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Store className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight">CorePOS</h2>
          <p className="text-xs text-muted-foreground">Admin Panel</p>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {visibleItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </ScrollArea>

      <Separator />
      <div className="p-4">
        <p className="text-xs text-muted-foreground">CorePOS v0.1.0</p>
      </div>
    </aside>
  );
}
