"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { people as seed, type Person, type Role } from "@/lib/mock-data";
import { initials } from "@/lib/utils";
import { Search, UserPlus, MoreHorizontal, Users, Mail } from "lucide-react";
import { toast } from "sonner";

const roleLabel: Record<Role, string> = { employee: "Employee", staff: "IT Staff", admin: "Company Admin" };
const roleBadge: Record<Role, "secondary" | "info" | "waiting"> = { employee: "secondary", staff: "info", admin: "waiting" };

export default function PeoplePage() {
  const [items, setItems] = useState<Person[]>(seed);
  const [tab, setTab] = useState<"all" | Role>("all");
  const [query, setQuery] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<Role>("employee");
  const [roleChange, setRoleChange] = useState<{ person: Person; role: Role } | null>(null);

  const filtered = useMemo(
    () =>
      items.filter(
        (p) =>
          (tab === "all" || p.role === tab) &&
          (p.name.toLowerCase().includes(query.toLowerCase()) || p.email.toLowerCase().includes(query.toLowerCase()))
      ),
    [items, tab, query]
  );

  function invite() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail)) {
      toast.error("Enter a valid work email address.");
      return;
    }
    const name = inviteEmail.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    setItems((list) => [
      { id: `u-${Date.now()}`, name, email: inviteEmail, role: inviteRole, title: "Invited", department: "—", avatarColor: "bg-muted text-ink-600", status: "invited" },
      ...list,
    ]);
    setInviteOpen(false);
    setInviteEmail("");
    toast.success(`Invitation sent to ${inviteEmail}.`);
  }

  function applyRole(id: string, role: Role) {
    setItems((list) => list.map((p) => (p.id === id ? { ...p, role } : p)));
    toast.success("Role updated. The change is logged in the audit trail.");
  }

  return (
    <div>
      <PageHeader
        title="People"
        description="Employees, IT staff and admins in Acme Corporation. Role changes are logged."
        actions={
          <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
            <DialogTrigger asChild>
              <Button><UserPlus className="size-4" /> Invite people</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite people</DialogTitle>
                <DialogDescription>They&apos;ll sign in with Google. The invite is bound to this exact email address.</DialogDescription>
              </DialogHeader>
              <div className="space-y-2">
                <Label htmlFor="invite-email">Work email</Label>
                <Input id="invite-email" type="email" placeholder="name@acme.com" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={inviteRole} onValueChange={(v) => setInviteRole(v as Role)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee: asks questions, opens tickets</SelectItem>
                    <SelectItem value="staff">IT Staff: works the queue, sends replies</SelectItem>
                    <SelectItem value="admin">Company Admin: full workspace control</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setInviteOpen(false)}>Cancel</Button>
                <Button onClick={invite}><Mail className="size-4" /> Send invite</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={tab} onValueChange={(v) => setTab(v as "all" | Role)}>
          <TabsList>
            <TabsTrigger value="all">Everyone</TabsTrigger>
            <TabsTrigger value="employee">Employees</TabsTrigger>
            <TabsTrigger value="staff">IT Staff</TabsTrigger>
            <TabsTrigger value="admin">Admins</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search people…" className="pl-8" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="p-4">
              <EmptyState icon={Users} title="No people match" description="Try a different name, or invite someone new." />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead className="border-b border-border text-[12px] text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-medium">Person</th>
                    <th className="px-5 py-3 font-medium">Role</th>
                    <th className="px-5 py-3 font-medium">Department</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="w-12 px-3 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/40">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="size-8">
                            <AvatarFallback className={p.avatarColor}>{initials(p.name)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">{p.name}</p>
                            <p className="text-[12px] text-muted-foreground">{p.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3"><Badge variant={roleBadge[p.role]}>{roleLabel[p.role]}</Badge></td>
                      <td className="px-5 py-3 text-muted-foreground">{p.department}</td>
                      <td className="px-5 py-3">
                        {p.status === "active" && <Badge variant="success" dot>Active</Badge>}
                        {p.status === "invited" && <Badge variant="warning" dot>Invite pending</Badge>}
                        {p.status === "suspended" && <Badge variant="critical" dot>Suspended</Badge>}
                      </td>
                      <td className="px-3 py-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label={`Actions for ${p.name}`}><MoreHorizontal className="size-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-52">
                            <DropdownMenuLabel>Change role</DropdownMenuLabel>
                            {(["employee", "staff", "admin"] as Role[])
                              .filter((r) => r !== p.role)
                              .map((r) => (
                                <DropdownMenuItem key={r} onClick={() => setRoleChange({ person: p, role: r })}>
                                  Make {roleLabel[r]}
                                </DropdownMenuItem>
                              ))}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => toast("Reminder sent.")}>Resend invite</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!roleChange}
        onOpenChange={(o) => !o && setRoleChange(null)}
        title={`Change ${roleChange?.person.name}'s role?`}
        description={`They will move to ${roleChange ? roleLabel[roleChange.role] : ""} immediately and their access will update on next sign-in. Admin changes are highlighted in the audit log.`}
        confirmLabel="Change role"
        destructive={roleChange?.role === "admin"}
        onConfirm={() => roleChange && applyRole(roleChange.person.id, roleChange.role)}
      />
    </div>
  );
}
