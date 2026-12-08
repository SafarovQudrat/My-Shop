import { useQuery } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import { mockReportData, mockSettings } from "@/mock/dashboard";
import type { ReportFilter } from "@/types";

export function useReportData(_filters?: ReportFilter) {
  return useQuery({
    queryKey: ["reports", _filters],
    queryFn: async () => {
      await simulateDelay();
      return mockReportData;
    },
  });
}

export function useSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      await simulateDelay();
      return mockSettings;
    },
  });
}
