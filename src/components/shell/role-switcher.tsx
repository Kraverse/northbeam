"use client";

import { useRouter } from "next/navigation";
import { Users, LifeBuoy, ShieldCheck } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import type { Role } from "@/lib/mock-data";

const roles: { role: Role; label: string; href: string; icon: typeof Users }[] = [
  { role: "employee", label: "Employee view", href: "/employee/dashboard", icon: LifeBuoy },
  { role: "staff", label: "IT Staff view", href: "/staff/dashboard", icon: Users },
  { role: "admin", label: "Company Admin view", href: "/admin/dashboard", icon: ShieldCheck },
];

export function RoleSwitcher({ current }: { current: Role }) {
  const router = useRouter();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="hidden sm:inline-flex">
          Switch view
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Preview as role</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {roles.map((r) => (
          <DropdownMenuItem
            key={r.role}
            onClick={() => router.push(r.href)}
            className={r.role === current ? "bg-muted" : undefined}
          >
            <r.icon className="size-4" />
            {r.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
