import { useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable } from "@/components/shared/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Input } from "@/components/ui/input";
import { useTransactions } from "@/hooks/useTransactions";
import { useBranches } from "@/hooks/useBranches";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { Transaction } from "@/types";

const paymentLabels: Record<string, string> = {
  cash: "Cash",
  card: "Card",
  transfer: "Transfer",
  debt: "Debt",
};

export function TransactionsPage() {
  const { data: branches } = useBranches();
  const [branchFilter, setBranchFilter] = useState<string>("");
  const [paymentFilter, setPaymentFilter] = useState<string>("");
  const [cashierFilter, setCashierFilter] = useState("");
  const [selected, setSelected] = useState<Transaction | null>(null);

  const { data: transactions, isLoading } = useTransactions({
    branchId: branchFilter && branchFilter !== "all" ? branchFilter : undefined,
    paymentType: paymentFilter && paymentFilter !== "all" ? paymentFilter : undefined,
    cashier: cashierFilter || undefined,
  });

  const { data: refundRequests } = useTransactions({ status: "pending_refund" });

  if (isLoading) return <div className="text-muted-foreground">Loading...</div>;

  const columns = [
    {
      key: "receipt",
      header: "Receipt #",
      render: (t: Transaction) => (
        <span className="font-mono text-sm">{t.receiptNumber}</span>
      ),
    },
    {
      key: "date",
      header: "Date",
      render: (t: Transaction) => formatDateTime(t.date),
    },
    { key: "branch", header: "Branch", render: (t: Transaction) => t.branchName },
    {
      key: "cashier",
      header: "Cashier",
      render: (t: Transaction) => t.cashierName,
    },
    {
      key: "payment",
      header: "Payment",
      render: (t: Transaction) => paymentLabels[t.paymentType],
    },
    {
      key: "total",
      header: "Total",
      render: (t: Transaction) => formatCurrency(t.total),
    },
    {
      key: "status",
      header: "Status",
      render: (t: Transaction) => (
        <Badge
          variant={
            t.status === "completed"
              ? "success"
              : t.status === "refunded"
                ? "secondary"
                : "destructive"
          }
        >
          {t.status.replace("_", " ")}
        </Badge>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Transactions"
        description="Receipt history and refund requests"
      />

      <Tabs defaultValue="history">
        <TabsList>
          <TabsTrigger value="history">Receipt History</TabsTrigger>
          <TabsTrigger value="refunds">
            Refund Requests
            {(refundRequests?.length ?? 0) > 0 && (
              <Badge variant="destructive" className="ml-2">
                {refundRequests?.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="mt-4">
          <DataTable
            data={transactions?.filter((t) => t.status !== "pending_refund") ?? []}
            searchKey="receiptNumber"
            searchPlaceholder="Search receipts..."
            onRowClick={setSelected}
            filters={
              <div className="flex gap-2">
                <Select value={branchFilter} onValueChange={setBranchFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="All branches" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All branches</SelectItem>
                    {branches?.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Payment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All types</SelectItem>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                    <SelectItem value="transfer">Transfer</SelectItem>
                    <SelectItem value="debt">Debt</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Cashier name"
                  value={cashierFilter}
                  onChange={(e) => setCashierFilter(e.target.value)}
                  className="w-[160px]"
                />
              </div>
            }
            columns={columns}
          />
        </TabsContent>

        <TabsContent value="refunds" className="mt-4">
          <DataTable
            data={refundRequests ?? []}
            searchKey="receiptNumber"
            searchPlaceholder="Search refund requests..."
            onRowClick={setSelected}
            columns={columns}
          />
        </TabsContent>
      </Tabs>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Receipt {selected?.receiptNumber}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Date</span>
                  <p>{formatDateTime(selected.date)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Branch</span>
                  <p>{selected.branchName}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Cashier</span>
                  <p>{selected.cashierName}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Payment</span>
                  <p>{paymentLabels[selected.paymentType]}</p>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selected.items.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell>{item.productName}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{formatCurrency(item.unitPrice)}</TableCell>
                      <TableCell>{formatCurrency(item.total)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex justify-between border-t pt-3 font-bold">
                <span>Total</span>
                <span>{formatCurrency(selected.total)}</span>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                This record is immutable and cannot be edited.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
