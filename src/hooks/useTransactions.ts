import { useQuery } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import { mockTransactions } from "@/mock/transactions";

interface TransactionFilters {
  branchId?: string;
  paymentType?: string;
  cashier?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: string;
}

export function useTransactions(filters?: TransactionFilters) {
  return useQuery({
    queryKey: ["transactions", filters],
    queryFn: async () => {
      await simulateDelay();
      let results = [...mockTransactions];

      if (filters?.branchId) {
        results = results.filter((t) => t.branchId === filters.branchId);
      }
      if (filters?.paymentType) {
        results = results.filter((t) => t.paymentType === filters.paymentType);
      }
      if (filters?.cashier) {
        results = results.filter((t) =>
          t.cashierName.toLowerCase().includes(filters.cashier!.toLowerCase()),
        );
      }
      if (filters?.status) {
        results = results.filter((t) => t.status === filters.status);
      }

      return results;
    },
  });
}

export function useTransaction(id: string) {
  return useQuery({
    queryKey: ["transactions", id],
    queryFn: async () => {
      await simulateDelay();
      const tx = mockTransactions.find((t) => t.id === id);
      if (!tx) throw new Error("Transaction not found");
      return tx;
    },
    enabled: !!id,
  });
}
