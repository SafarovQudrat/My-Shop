import type { Device } from "@/types";

export const mockDevices: Device[] = [
  {
    id: "d1",
    name: "POS Terminal 1",
    type: "tablet",
    module: "pos",
    branchId: "b1",
    branchName: "Downtown Cafe",
    status: "online",
    lastSync: "2026-08-22T14:30:00Z",
  },
  {
    id: "d2",
    name: "Kitchen Display",
    type: "tablet",
    module: "waiter",
    branchId: "b1",
    branchName: "Downtown Cafe",
    status: "online",
    lastSync: "2026-08-22T14:28:00Z",
  },
  {
    id: "d3",
    name: "Warehouse Scanner",
    type: "phone",
    module: "warehouse",
    branchId: "b1",
    branchName: "Downtown Cafe",
    status: "offline",
    lastSync: "2026-08-22T08:15:00Z",
  },
  {
    id: "d4",
    name: "Manager PC",
    type: "pc",
    module: "admin",
    branchId: "b1",
    branchName: "Downtown Cafe",
    status: "online",
    lastSync: "2026-08-22T14:32:00Z",
  },
  {
    id: "d5",
    name: "POS Terminal 2",
    type: "tablet",
    module: "pos",
    branchId: "b2",
    branchName: "Westside Bistro",
    status: "online",
    lastSync: "2026-08-22T14:25:00Z",
  },
  {
    id: "d6",
    name: "Waiter Phone 1",
    type: "phone",
    module: "waiter",
    branchId: "b2",
    branchName: "Westside Bistro",
    status: "online",
    lastSync: "2026-08-22T14:20:00Z",
  },
  {
    id: "d7",
    name: "POS Terminal 3",
    type: "tablet",
    module: "pos",
    branchId: "b3",
    branchName: "Harbor Restaurant",
    status: "offline",
    lastSync: "2026-08-21T22:00:00Z",
  },
  {
    id: "d8",
    name: "Inventory Tablet",
    type: "tablet",
    module: "warehouse",
    branchId: "b3",
    branchName: "Harbor Restaurant",
    status: "online",
    lastSync: "2026-08-22T13:45:00Z",
  },
];

export function generateActivationCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
    if (i === 3) code += "-";
  }
  return code;
}
