import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Copy, Check } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable } from "@/components/shared/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { useDevices, useRegisterDevice } from "@/hooks/useDevices";
import { useBranches } from "@/hooks/useBranches";
import { formatDateTime } from "@/lib/utils";
import type { DeviceModule, DeviceType } from "@/types";

const deviceSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.enum(["phone", "tablet", "pc"]),
  module: z.enum(["pos", "warehouse", "waiter", "admin"]),
  branchId: z.string().min(1),
  branchName: z.string(),
});

type DeviceForm = z.infer<typeof deviceSchema>;

const moduleLabels: Record<DeviceModule, string> = {
  pos: "POS / Cashier",
  warehouse: "Warehouse",
  waiter: "Waiter",
  admin: "Admin",
};

const typeLabels: Record<DeviceType, string> = {
  phone: "Phone",
  tablet: "Tablet",
  pc: "PC",
};

export function DevicesPage() {
  const { data: devices, isLoading } = useDevices();
  const { data: branches } = useBranches();
  const registerDevice = useRegisterDevice();
  const [showAdd, setShowAdd] = useState(false);
  const [activationCode, setActivationCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const form = useForm<DeviceForm>({
    resolver: zodResolver(deviceSchema),
    defaultValues: { type: "tablet", module: "pos" },
  });

  const onSubmit = async (data: DeviceForm) => {
    const result = await registerDevice.mutateAsync(data);
    setActivationCode(result.activationCode);
  };

  const handleCopy = () => {
    if (activationCode) {
      navigator.clipboard.writeText(activationCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const closeDialog = () => {
    setShowAdd(false);
    setActivationCode(null);
    form.reset();
  };

  if (isLoading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <PageHeader
        title="Devices"
        description="Manage device roles and activation"
      >
        <Button onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Register Device
        </Button>
      </PageHeader>

      <DataTable
        data={devices ?? []}
        searchKey="name"
        searchPlaceholder="Search devices..."
        columns={[
          { key: "name", header: "Device Name", render: (d) => d.name },
          {
            key: "type",
            header: "Type",
            render: (d) => typeLabels[d.type],
          },
          {
            key: "module",
            header: "Module",
            render: (d) => moduleLabels[d.module],
          },
          { key: "branch", header: "Branch", render: (d) => d.branchName },
          {
            key: "status",
            header: "Status",
            render: (d) => (
              <Badge variant={d.status === "online" ? "success" : "secondary"}>
                {d.status}
              </Badge>
            ),
          },
          {
            key: "sync",
            header: "Last Sync",
            render: (d) => formatDateTime(d.lastSync),
          },
        ]}
      />

      <Dialog open={showAdd} onOpenChange={closeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {activationCode ? "Device Activation Code" : "Register New Device"}
            </DialogTitle>
            <DialogDescription>
              {activationCode
                ? "Enter this code on the device to complete registration"
                : "Configure the new device settings"}
            </DialogDescription>
          </DialogHeader>

          {activationCode ? (
            <div className="space-y-4 text-center">
              <div className="rounded-lg bg-muted p-6">
                <p className="text-3xl font-mono font-bold tracking-widest text-primary">
                  {activationCode}
                </p>
              </div>
              <Button variant="outline" onClick={handleCopy} className="w-full">
                {copied ? (
                  <Check className="mr-2 h-4 w-4" />
                ) : (
                  <Copy className="mr-2 h-4 w-4" />
                )}
                {copied ? "Copied!" : "Copy Code"}
              </Button>
              <Button onClick={closeDialog} className="w-full">
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label>Device Name</Label>
                <Input {...form.register("name")} placeholder="e.g. POS Terminal 3" />
              </div>
              <div className="space-y-2">
                <Label>Device Type</Label>
                <Select
                  value={form.watch("type")}
                  onValueChange={(v) => form.setValue("type", v as DeviceType)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="phone">Phone</SelectItem>
                    <SelectItem value="tablet">Tablet</SelectItem>
                    <SelectItem value="pc">PC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Assigned Module</Label>
                <Select
                  value={form.watch("module")}
                  onValueChange={(v) => form.setValue("module", v as DeviceModule)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pos">POS / Cashier</SelectItem>
                    <SelectItem value="warehouse">Warehouse</SelectItem>
                    <SelectItem value="waiter">Waiter</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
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
              <Button type="submit" className="w-full" disabled={registerDevice.isPending}>
                Generate Activation Code
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
