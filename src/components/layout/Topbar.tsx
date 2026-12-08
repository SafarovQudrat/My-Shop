import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useAuth, getRoleLabel } from "@/context/AuthContext";
import { useBranches } from "@/hooks/useBranches";
import { ChevronDown, LogOut, User } from "lucide-react";

export function Topbar() {
  const { user, logout, selectedBranchId, setSelectedBranchId } = useAuth();
  const { data: branches } = useBranches();
  const isSuperAdmin = user?.role === "super_admin";

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-4">
        {isSuperAdmin && branches && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Branch:</span>
            <Select
              value={selectedBranchId ?? "all"}
              onValueChange={(v) =>
                setSelectedBranchId(v === "all" ? branches[0].id : v)
              }
            >
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Select branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                {branches.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    {b.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        {!isSuperAdmin && user?.branchId && (
          <span className="text-sm text-muted-foreground">
            Branch:{" "}
            <span className="font-medium text-foreground">
              {branches?.find((b) => b.id === user.branchId)?.name ?? "—"}
            </span>
          </span>
        )}
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-sm font-medium">{user?.fullName}</p>
              <p className="text-xs text-muted-foreground">
                {user ? getRoleLabel(user.role) : ""}
              </p>
            </div>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>
            <User className="mr-2 h-4 w-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout} className="text-destructive">
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
