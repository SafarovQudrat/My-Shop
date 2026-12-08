import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import { mockBranches } from "@/mock/branches";
import type { Branch } from "@/types";

export function useBranches() {
  return useQuery({
    queryKey: ["branches"],
    queryFn: async () => {
      await simulateDelay();
      return mockBranches;
    },
  });
}

export function useBranch(id: string) {
  return useQuery({
    queryKey: ["branches", id],
    queryFn: async () => {
      await simulateDelay();
      const branch = mockBranches.find((b) => b.id === id);
      if (!branch) throw new Error("Branch not found");
      return branch;
    },
    enabled: !!id,
  });
}

export function useCreateBranch() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Branch, "id" | "employeeCount" | "deviceCount">) => {
      await simulateDelay();
      const newBranch: Branch = {
        ...data,
        id: `b${Date.now()}`,
        employeeCount: 0,
        deviceCount: 0,
      };
      mockBranches.push(newBranch);
      return newBranch;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["branches"] }),
  });
}
