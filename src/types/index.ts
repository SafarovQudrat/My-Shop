export type UserRole =
  | "super_admin"
  | "branch_manager"
  | "accountant"
  | "cashier";

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  branchId?: string;
  avatar?: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  employeeCount: number;
  deviceCount: number;
  status: "active" | "inactive";
  phone?: string;
  manager?: string;
}

export interface Employee {
  id: string;
  fullName: string;
  role: UserRole;
  branchId: string;
  branchName: string;
  status: "active" | "inactive";
  email?: string;
  phone?: string;
}

export interface Permission {
  id: string;
  label: string;
  superAdmin: boolean;
  branchManager: boolean;
  accountant: boolean;
  cashier: boolean;
}

export type DeviceType = "phone" | "tablet" | "pc";
export type DeviceModule = "pos" | "warehouse" | "waiter" | "admin";

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  module: DeviceModule;
  branchId: string;
  branchName: string;
  status: "online" | "offline";
  lastSync: string;
}

export interface Category {
  id: string;
  name: string;
  parentId?: string;
  children?: Category[];
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  price: number;
  stock: number;
  criticalThreshold: number;
  unit: string;
}

export interface RecipeIngredient {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

export interface TransactionItem {
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Transaction {
  id: string;
  receiptNumber: string;
  date: string;
  branchId: string;
  branchName: string;
  cashierName: string;
  paymentType: "cash" | "card" | "transfer" | "debt";
  total: number;
  items: TransactionItem[];
  status: "completed" | "refunded" | "pending_refund";
}

export interface Debtor {
  id: string;
  fullName: string;
  phone: string;
  debtAmount: number;
  dueDate: string;
  smsReminderSent: boolean;
  branchId: string;
}

export interface DashboardStats {
  activeBranches: number;
  totalDevices: number;
  onlineDevices: number;
  offlineDevices: number;
  lowStockCount: number;
  debtDueToday: number;
}

export interface RevenueDataPoint {
  label: string;
  revenue: number;
  orders: number;
}

export interface ReportFilter {
  dateFrom: string;
  dateTo: string;
  branchId?: string;
  categoryId?: string;
  paymentType?: string;
}

export interface Settings {
  general: {
    companyName: string;
    timezone: string;
    currency: string;
    language: string;
  };
  payment: {
    stripeEnabled: boolean;
    stripeKey: string;
    paypalEnabled: boolean;
    cashEnabled: boolean;
  };
  sms: {
    provider: string;
    apiKey: string;
    senderId: string;
    enabled: boolean;
  };
  backup: {
    autoBackup: boolean;
    frequency: "daily" | "weekly" | "monthly";
    lastBackup: string;
  };
}
