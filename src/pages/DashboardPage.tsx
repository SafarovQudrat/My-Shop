import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Building2,
  Monitor,
  AlertTriangle,
  Users,
  Package,
  Receipt,
  BookOpen,
  BarChart3,
} from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useDashboardStats,
  useRevenueData,
  useLowStockItems,
  useDebtDueToday,
  type RevenuePeriod,
} from "@/hooks/useDashboard";
import { formatCurrency } from "@/lib/utils";

const quickLinks = [
  { to: "/branches", label: "Branches", icon: Building2, desc: "Manage locations" },
  { to: "/employees", label: "Employees", icon: Users, desc: "Staff management" },
  { to: "/catalog", label: "Catalog", icon: Package, desc: "Products & inventory" },
  { to: "/transactions", label: "Transactions", icon: Receipt, desc: "Receipt history" },
  { to: "/debtors", label: "Debtors", icon: BookOpen, desc: "Customer debts" },
  { to: "/reports", label: "Reports", icon: BarChart3, desc: "Analytics & exports" },
];

export function DashboardPage() {
  const [period, setPeriod] = useState<RevenuePeriod>("daily");
  const { data: stats } = useDashboardStats();
  const { data: revenue } = useRevenueData(period);
  const { data: lowStock } = useLowStockItems();
  const { data: debtDue } = useDebtDueToday();

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of your POS operations"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard
          title="Active Branches"
          value={stats?.activeBranches ?? "—"}
          icon={Building2}
        />
        <StatCard
          title="Devices Online"
          value={`${stats?.onlineDevices ?? 0} / ${stats?.totalDevices ?? 0}`}
          description={`${stats?.offlineDevices ?? 0} offline`}
          icon={Monitor}
        />
        <StatCard
          title="Low Stock Items"
          value={stats?.lowStockCount ?? "—"}
          description="Below critical threshold"
          icon={AlertTriangle}
        />
        <StatCard
          title="Debts Due Today"
          value={stats?.debtDueToday ?? "—"}
          description="Customers with payments due"
          icon={Users}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Revenue</CardTitle>
              <CardDescription>Sales performance over time</CardDescription>
            </div>
            <Tabs
              value={period}
              onValueChange={(v) => setPeriod(v as RevenuePeriod)}
            >
              <TabsList>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              {period === "daily" ? (
                <BarChart data={revenue}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="label" className="text-xs" />
                  <YAxis className="text-xs" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Bar dataKey="revenue" fill="hsl(221, 83%, 53%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={revenue}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="label" className="text-xs" />
                  <YAxis className="text-xs" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(221, 83%, 53%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(221, 83%, 53%)" }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                Low Stock Alert
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {lowStock?.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span>{item.name}</span>
                  <Badge variant="destructive">
                    {item.stock} / {item.threshold}
                  </Badge>
                </div>
              ))}
              {(!lowStock || lowStock.length === 0) && (
                <p className="text-sm text-muted-foreground">All stock levels OK</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Debts Due Today</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {debtDue?.map((debt) => (
                <div
                  key={debt.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span>{debt.name}</span>
                  <span className="font-medium text-destructive">
                    {formatCurrency(debt.amount)}
                  </span>
                </div>
              ))}
              {(!debtDue || debtDue.length === 0) && (
                <p className="text-sm text-muted-foreground">No debts due today</p>
              )}
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link to="/debtors">View all debtors</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Links</CardTitle>
          <CardDescription>Jump to common management tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <link.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{link.label}</p>
                  <p className="text-xs text-muted-foreground">{link.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
