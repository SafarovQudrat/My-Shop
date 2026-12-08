import { useQuery } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import {
  mockDashboardStats,
  mockDailyRevenue,
  mockWeeklyRevenue,
  mockMonthlyRevenue,
  mockLowStockItems,
  mockDebtDueToday,
} from "@/mock/dashboard";

export type RevenuePeriod = "daily" | "weekly" | "monthly";

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: async () => {
      await simulateDelay();
      return mockDashboardStats;
    },
  });
}

export function useRevenueData(period: RevenuePeriod) {
  return useQuery({
    queryKey: ["dashboard", "revenue", period],
    queryFn: async () => {
      await simulateDelay();
      switch (period) {
        case "weekly":
          return mockWeeklyRevenue;
        case "monthly":
          return mockMonthlyRevenue;
        default:
          return mockDailyRevenue;
      }
    },
  });
}

export function useLowStockItems() {
  return useQuery({
    queryKey: ["dashboard", "lowStock"],
    queryFn: async () => {
      await simulateDelay();
      return mockLowStockItems;
    },
  });
}

export function useDebtDueToday() {
  return useQuery({
    queryKey: ["dashboard", "debtDueToday"],
    queryFn: async () => {
      await simulateDelay();
      return mockDebtDueToday;
    },
  });
}
