import type {
  DashboardStats,
  RevenueDataPoint,
  Settings,
} from "@/types";

export const mockDashboardStats: DashboardStats = {
  activeBranches: 3,
  totalDevices: 18,
  onlineDevices: 14,
  offlineDevices: 4,
  lowStockCount: 5,
  debtDueToday: 3,
};

export const mockDailyRevenue: RevenueDataPoint[] = [
  { label: "Mon", revenue: 4200, orders: 85 },
  { label: "Tue", revenue: 3800, orders: 72 },
  { label: "Wed", revenue: 5100, orders: 98 },
  { label: "Thu", revenue: 4600, orders: 88 },
  { label: "Fri", revenue: 6200, orders: 115 },
  { label: "Sat", revenue: 7800, orders: 142 },
  { label: "Sun", revenue: 5400, orders: 102 },
];

export const mockWeeklyRevenue: RevenueDataPoint[] = [
  { label: "Week 1", revenue: 28500, orders: 520 },
  { label: "Week 2", revenue: 31200, orders: 580 },
  { label: "Week 3", revenue: 29800, orders: 545 },
  { label: "Week 4", revenue: 33100, orders: 610 },
];

export const mockMonthlyRevenue: RevenueDataPoint[] = [
  { label: "Mar", revenue: 98000, orders: 1850 },
  { label: "Apr", revenue: 105000, orders: 1920 },
  { label: "May", revenue: 112000, orders: 2100 },
  { label: "Jun", revenue: 108000, orders: 1980 },
  { label: "Jul", revenue: 118000, orders: 2250 },
  { label: "Aug", revenue: 95000, orders: 1780 },
];

export const mockLowStockItems = [
  { id: "p3", name: "Iced Latte", stock: 15, threshold: 20 },
  { id: "p5", name: "Grilled Chicken", stock: 8, threshold: 15 },
  { id: "p7", name: "Tiramisu", stock: 5, threshold: 8 },
  { id: "p8", name: "Milk (1L)", stock: 12, threshold: 20 },
];

export const mockDebtDueToday = [
  { id: "db1", name: "John Smith", amount: 125.5 },
  { id: "db2", name: "Maria Garcia", amount: 45.0 },
  { id: "db6", name: "Nina Patel", amount: 52.0 },
];

export const mockSettings: Settings = {
  general: {
    companyName: "CorePOS Demo Inc.",
    timezone: "America/New_York",
    currency: "USD",
    language: "en",
  },
  payment: {
    stripeEnabled: true,
    stripeKey: "sk_test_****",
    paypalEnabled: false,
    cashEnabled: true,
  },
  sms: {
    provider: "Twilio",
    apiKey: "AC****",
    senderId: "CorePOS",
    enabled: true,
  },
  backup: {
    autoBackup: true,
    frequency: "daily",
    lastBackup: "2026-08-22T03:00:00Z",
  },
};

export const mockReportData = [
  { category: "Beverages", revenue: 45200, orders: 890, avgOrder: 50.79 },
  { category: "Main Dishes", revenue: 68400, orders: 520, avgOrder: 131.54 },
  { category: "Appetizers", revenue: 22100, orders: 380, avgOrder: 58.16 },
  { category: "Desserts", revenue: 15800, orders: 290, avgOrder: 54.48 },
];
