import { useForm } from "react-hook-form";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSettings } from "@/hooks/useReports";
import { formatDateTime } from "@/lib/utils";

export function SettingsPage() {
  const { data: settings, isLoading } = useSettings();

  const generalForm = useForm({
    values: settings?.general,
  });

  const paymentForm = useForm({
    values: settings?.payment,
  });

  const smsForm = useForm({
    values: settings?.sms,
  });

  const backupForm = useForm({
    values: settings?.backup,
  });

  if (isLoading) return <div className="text-muted-foreground">Loading...</div>;

  const handleSave = () => {
    alert("Settings saved (mock) — will connect to backend later.");
  };

  return (
    <div>
      <PageHeader title="Settings" description="System configuration and integrations" />

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="payment">Payment Integrations</TabsTrigger>
          <TabsTrigger value="sms">SMS Gateway</TabsTrigger>
          <TabsTrigger value="backup">Backup</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>General Information</CardTitle>
              <CardDescription>Basic system settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input {...generalForm.register("companyName")} />
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select
                  value={generalForm.watch("timezone")}
                  onValueChange={(v) => generalForm.setValue("timezone", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/New_York">Eastern (US)</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific (US)</SelectItem>
                    <SelectItem value="Europe/London">London (GMT)</SelectItem>
                    <SelectItem value="Asia/Tashkent">Tashkent (UZT)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Currency</Label>
                <Select
                  value={generalForm.watch("currency")}
                  onValueChange={(v) => generalForm.setValue("currency", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="UZS">UZS (so'm)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Language</Label>
                <Select
                  value={generalForm.watch("language")}
                  onValueChange={(v) => generalForm.setValue("language", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="uz">Uzbek</SelectItem>
                    <SelectItem value="ru">Russian</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSave}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Integrations</CardTitle>
              <CardDescription>Configure payment providers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={paymentForm.watch("stripeEnabled")}
                  onCheckedChange={(v) =>
                    paymentForm.setValue("stripeEnabled", !!v)
                  }
                />
                <Label>Enable Stripe</Label>
              </div>
              <div className="space-y-2">
                <Label>Stripe Secret Key</Label>
                <Input
                  type="password"
                  {...paymentForm.register("stripeKey")}
                />
              </div>
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={paymentForm.watch("paypalEnabled")}
                  onCheckedChange={(v) =>
                    paymentForm.setValue("paypalEnabled", !!v)
                  }
                />
                <Label>Enable PayPal</Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={paymentForm.watch("cashEnabled")}
                  onCheckedChange={(v) =>
                    paymentForm.setValue("cashEnabled", !!v)
                  }
                />
                <Label>Enable Cash Payments</Label>
              </div>
              <Button onClick={handleSave}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sms" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>SMS Gateway</CardTitle>
              <CardDescription>Configure SMS notifications for debt reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={smsForm.watch("enabled")}
                  onCheckedChange={(v) => smsForm.setValue("enabled", !!v)}
                />
                <Label>Enable SMS Notifications</Label>
              </div>
              <div className="space-y-2">
                <Label>Provider</Label>
                <Select
                  value={smsForm.watch("provider")}
                  onValueChange={(v) => smsForm.setValue("provider", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Twilio">Twilio</SelectItem>
                    <SelectItem value="Eskiz">Eskiz (UZ)</SelectItem>
                    <SelectItem value="Playmobile">Playmobile (UZ)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>API Key</Label>
                <Input type="password" {...smsForm.register("apiKey")} />
              </div>
              <div className="space-y-2">
                <Label>Sender ID</Label>
                <Input {...smsForm.register("senderId")} />
              </div>
              <Button onClick={handleSave}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Backup</CardTitle>
              <CardDescription>Automated data backup settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={backupForm.watch("autoBackup")}
                  onCheckedChange={(v) =>
                    backupForm.setValue("autoBackup", !!v)
                  }
                />
                <Label>Enable Automatic Backups</Label>
              </div>
              <div className="space-y-2">
                <Label>Frequency</Label>
                <Select
                  value={backupForm.watch("frequency")}
                  onValueChange={(v) =>
                    backupForm.setValue(
                      "frequency",
                      v as "daily" | "weekly" | "monthly",
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-md bg-muted p-3 text-sm">
                <span className="text-muted-foreground">Last backup: </span>
                <span className="font-medium">
                  {settings?.backup.lastBackup
                    ? formatDateTime(settings.backup.lastBackup)
                    : "Never"}
                </span>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSave}>Save Changes</Button>
                <Button variant="outline" onClick={() => alert("Backup started (mock)")}>
                  Run Backup Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
