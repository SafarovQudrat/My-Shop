import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable } from "@/components/shared/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useEmployees,
  usePermissions,
  useCreateEmployee,
} from "@/hooks/useEmployees";
import { useBranches } from "@/hooks/useBranches";
import { getRoleLabel } from "@/context/AuthContext";
import type { Employee, UserRole } from "@/types";

const employeeSchema = z.object({
  fullName: z.string().min(1, "Name is required"),
  role: z.enum(["super_admin", "branch_manager", "accountant", "cashier"]),
  branchId: z.string().min(1, "Branch is required"),
  branchName: z.string(),
  status: z.enum(["active", "inactive"]),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
});

type EmployeeForm = z.infer<typeof employeeSchema>;

export function EmployeesPage() {
  const { data: employees, isLoading } = useEmployees();
  const { data: permissions } = usePermissions();
  const { data: branches } = useBranches();
  const createEmployee = useCreateEmployee();
  const [showAdd, setShowAdd] = useState(false);

  const form = useForm<EmployeeForm>({
    resolver: zodResolver(employeeSchema),
    defaultValues: { status: "active", role: "cashier" },
  });

  const onSubmit = async (data: EmployeeForm) => {
    const branch = branches?.find((b) => b.id === data.branchId);
    await createEmployee.mutateAsync({
      ...data,
      branchName: branch?.name ?? "",
      email: data.email || undefined,
    });
    setShowAdd(false);
    form.reset();
  };

  if (isLoading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <PageHeader title="Employees" description="Manage staff and permissions">
        <Button onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Employee
        </Button>
      </PageHeader>

      <Tabs defaultValue="list">
        <TabsList>
          <TabsTrigger value="list">Employee List</TabsTrigger>
          <TabsTrigger value="permissions">Permissions Matrix</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-4">
          <DataTable
            data={employees ?? []}
            searchKey="fullName"
            searchPlaceholder="Search employees..."
            columns={[
              { key: "name", header: "Full Name", render: (e) => e.fullName },
              {
                key: "role",
                header: "Role",
                render: (e) => getRoleLabel(e.role),
              },
              { key: "branch", header: "Branch", render: (e) => e.branchName },
              {
                key: "status",
                header: "Status",
                render: (e) => (
                  <Badge variant={e.status === "active" ? "success" : "secondary"}>
                    {e.status}
                  </Badge>
                ),
              },
            ]}
          />
        </TabsContent>

        <TabsContent value="permissions" className="mt-4">
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px]">Permission</TableHead>
                  <TableHead className="text-center">Super Admin</TableHead>
                  <TableHead className="text-center">Branch Manager</TableHead>
                  <TableHead className="text-center">Accountant</TableHead>
                  <TableHead className="text-center">Cashier</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions?.map((perm) => (
                  <TableRow key={perm.id}>
                    <TableCell className="font-medium">{perm.label}</TableCell>
                    <TableCell className="text-center">
                      <Checkbox checked={perm.superAdmin} disabled />
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox checked={perm.branchManager} disabled />
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox checked={perm.accountant} disabled />
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox checked={perm.cashier} disabled />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Employee</DialogTitle>
            <DialogDescription>Register a new staff member</DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input {...form.register("fullName")} />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select
                value={form.watch("role")}
                onValueChange={(v) => form.setValue("role", v as UserRole)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="branch_manager">Branch Manager</SelectItem>
                  <SelectItem value="accountant">Accountant</SelectItem>
                  <SelectItem value="cashier">Cashier</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Branch</Label>
              <Select
                value={form.watch("branchId")}
                onValueChange={(v) => {
                  form.setValue("branchId", v);
                  const branch = branches?.find((b) => b.id === v);
                  form.setValue("branchName", branch?.name ?? "");
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  {branches?.map((b) => (
                    <SelectItem key={b.id} value={b.id}>
                      {b.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" {...form.register("email")} />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input {...form.register("phone")} />
            </div>
            <Button type="submit" className="w-full" disabled={createEmployee.isPending}>
              Add Employee
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
