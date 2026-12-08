import { useQuery } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import { mockDebtors } from "@/mock/debtors";

export function useDebtors(branchId?: string) {
  return useQuery({
    queryKey: ["debtors", branchId],
    queryFn: async () => {
      await simulateDelay();
      if (branchId) {
        return mockDebtors.filter((d) => d.branchId === branchId);
      }
      return mockDebtors;
    },
  });
}
