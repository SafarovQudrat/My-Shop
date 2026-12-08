import type { User } from "@/types";

export const mockUsers: User[] = [
  {
    id: "1",
    username: "admin",
    fullName: "Alex Johnson",
    role: "super_admin",
  },
  {
    id: "2",
    username: "manager",
    fullName: "Sarah Chen",
    role: "branch_manager",
    branchId: "b1",
  },
  {
    id: "3",
    username: "accountant",
    fullName: "Michael Torres",
    role: "accountant",
    branchId: "b1",
  },
  {
    id: "4",
    username: "cashier",
    fullName: "Emma Wilson",
    role: "cashier",
    branchId: "b2",
  },
];

export const MOCK_PASSWORD = "password123";
