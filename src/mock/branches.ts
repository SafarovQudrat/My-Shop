import type { Branch } from "@/types";

export const mockBranches: Branch[] = [
  {
    id: "b1",
    name: "Downtown Cafe",
    address: "123 Main Street, New York, NY 10001",
    employeeCount: 12,
    deviceCount: 5,
    status: "active",
    phone: "+1 212-555-0101",
    manager: "Sarah Chen",
  },
  {
    id: "b2",
    name: "Westside Bistro",
    address: "456 West Ave, Los Angeles, CA 90001",
    employeeCount: 8,
    deviceCount: 4,
    status: "active",
    phone: "+1 310-555-0202",
    manager: "David Park",
  },
  {
    id: "b3",
    name: "Harbor Restaurant",
    address: "789 Harbor Blvd, Seattle, WA 98101",
    employeeCount: 15,
    deviceCount: 7,
    status: "active",
    phone: "+1 206-555-0303",
    manager: "Lisa Nguyen",
  },
  {
    id: "b4",
    name: "Airport Kiosk",
    address: "Terminal 3, JFK Airport, NY 11430",
    employeeCount: 4,
    deviceCount: 2,
    status: "inactive",
    phone: "+1 718-555-0404",
    manager: "James Miller",
  },
];
