import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import { mockDevices, generateActivationCode } from "@/mock/devices";
import type { Device } from "@/types";

export function useDevices(branchId?: string) {
  return useQuery({
    queryKey: ["devices", branchId],
    queryFn: async () => {
      await simulateDelay();
      if (branchId) {
        return mockDevices.filter((d) => d.branchId === branchId);
      }
      return mockDevices;
    },
  });
}

export function useRegisterDevice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Device, "id" | "status" | "lastSync">) => {
      await simulateDelay();
      const activationCode = generateActivationCode();
      const newDevice: Device = {
        ...data,
        id: `d${Date.now()}`,
        status: "offline",
        lastSync: new Date().toISOString(),
      };
      mockDevices.push(newDevice);
      return { device: newDevice, activationCode };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["devices"] }),
  });
}
