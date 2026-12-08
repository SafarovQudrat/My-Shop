import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable } from "@/components/shared/DataTable";
import { Badge } from "@/components/ui/badge";
import { useDebtors } from "@/hooks/useDebtors";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Debtor } from "@/types";

function isOverdue(dueDate: string): boolean {
  return new Date(dueDate) < new Date(new Date().toDateString());
}

export function DebtorsPage() {
  const { data: debtors, isLoading } = useDebtors();

  if (isLoading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <PageHeader
        title="Debtors Book"
        description="Track customer debts and payment reminders"
      />

      <DataTable
        data={debtors ?? []}
        searchKey="fullName"
        searchPlaceholder="Search customers..."
        columns={[
          {
            key: "name",
            header: "Full Name",
            render: (d: Debtor) => d.fullName,
          },
          { key: "phone", header: "Phone", render: (d: Debtor) => d.phone },
          {
            key: "debt",
            header: "Debt Amount",
            render: (d: Debtor) => {
              const overdue = isOverdue(d.dueDate);
              return (
                <span className={overdue ? "text-destructive font-semibold" : "font-medium"}>
                  {formatCurrency(d.debtAmount)}
                </span>
              );
            },
          },
          {
            key: "due",
            header: "Due Date",
            render: (d: Debtor) => {
              const overdue = isOverdue(d.dueDate);
              return (
                <span className={overdue ? "text-destructive font-medium" : ""}>
                  {formatDate(d.dueDate)}
                  {overdue && (
                    <Badge variant="destructive" className="ml-2">
                      Overdue
                    </Badge>
                  )}
                </span>
              );
            },
          },
          {
            key: "sms",
            header: "SMS Reminder",
            render: (d: Debtor) => (
              <Badge variant={d.smsReminderSent ? "success" : "secondary"}>
                {d.smsReminderSent ? "Sent" : "Not sent"}
              </Badge>
            ),
          },
        ]}
      />
    </div>
  );
}
