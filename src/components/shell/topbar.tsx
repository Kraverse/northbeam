"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, Bell, LogOut, Settings, UserRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { RoleSwitcher } from "@/components/shell/role-switcher";
import { Logo } from "@/components/shell/logo";
import { SidebarNav } from "@/components/shell/sidebar-nav";
import { initials } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { Role } from "@/lib/mock-data";

export function Topbar({
  role,
  user,
  notificationCount = 0,
  notificationHref = "#",
}: {
  role: Role;
  user: { name: string; title: string };
  notificationCount?: number;
  notificationHref?: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleSignOut() {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      window.alert("Unable to sign out. Please try again.");
      return;
    }
    window.location.assign("/login");
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-surface/80 lg:px-6">
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0">
          <div className="flex h-14 items-center border-b border-border px-5">
            <Logo />
          </div>
          <div className="py-4">
            <SidebarNav role={role} onNavigate={() => setMobileOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>

      <div className="hidden items-center gap-2 lg:flex lg:w-64">
        <Logo />
      </div>

      <div className="relative hidden flex-1 max-w-md md:block">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tickets, requests, docs…"
          className="h-9 pl-8 bg-muted border-transparent focus-visible:bg-surface focus-visible:border-ring"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <RoleSwitcher current={role} />

        <Button variant="ghost" size="icon" className="relative" asChild>
          <Link href={notificationHref}>
            <Bell className="size-[18px]" />
            {notificationCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex size-2 rounded-full bg-signal-500 ring-2 ring-surface" />
            )}
          </Link>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-full pl-1 pr-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 cursor-pointer">
              <Avatar className="size-8">
                <AvatarFallback>{initials(user.name)}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <p className="text-sm font-medium text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.title}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <UserRound />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings />
              Preferences
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => void handleSignOut()}>
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
