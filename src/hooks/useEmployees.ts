import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import { mockEmployees, mockPermissions } from "@/mock/employees";
import type { Employee } from "@/types";

export function useEmployees(branchId?: string) {
  return useQuery({
    queryKey: ["employees", branchId],
    queryFn: async () => {
      await simulateDelay();
      if (branchId) {
        return mockEmployees.filter((e) => e.branchId === branchId);
      }
      return mockEmployees;
    },
  });
}

export function usePermissions() {
  return useQuery({
    queryKey: ["permissions"],
    queryFn: async () => {
      await simulateDelay();
      return mockPermissions;
    },
  });
}

export function useCreateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Employee, "id">) => {
      await simulateDelay();
      const newEmployee: Employee = { ...data, id: `e${Date.now()}` };
      mockEmployees.push(newEmployee);
      return newEmployee;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["employees"] }),
  });
}

export function useUpdateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<Employee> & { id: string }) => {
      await simulateDelay();
      const idx = mockEmployees.findIndex((e) => e.id === id);
      if (idx >= 0) mockEmployees[idx] = { ...mockEmployees[idx], ...data };
      return mockEmployees[idx];
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["employees"] }),
  });
}
