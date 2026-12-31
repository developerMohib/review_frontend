"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { LogOut, Menu } from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { logOut } from "@/lib/apiServices/authService";
import type { UserData } from "@/types";

export default function DashboardHeader({
  currentUser,
}: {
  currentUser: UserData;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogOut = () => {
    startTransition(async () => {
      try {
        await logOut();
        router.replace("/login");
        router.refresh();
      } catch (error) {
        console.error("Logout failed:", error);
      }
    });
  };

  return (
    <>
      <CardHeader className="sticky top-0 z-30 flex min-h-20 flex-row items-center justify-between gap-4 border-b bg-background/95 px-4 py-3 backdrop-blur-md md:px-6">
        <CardContent className="flex min-w-0 items-center gap-3 p-0">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="shrink-0 md:hidden"
            aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isSidebarOpen}
            aria-controls="mobile-dashboard-sidebar"
            onClick={() => setIsSidebarOpen((open) => !open)}
          >
            <Menu className="size-5" />
          </Button>

          <CardContent className="min-w-0 space-y-1 p-0">
            <CardTitle className="truncate text-lg font-bold tracking-tight sm:text-2xl">
              Welcome back, {currentUser.name ?? "Bro"}! 👋
            </CardTitle>
          </CardContent>
        </CardContent>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-10 shrink-0 rounded-full p-0"
                aria-label="Open account menu"
              >
                <Image
                  alt={currentUser.name ?? "User"}
                  src={
                    currentUser.avatar ??
                    "https://miro.medium.com/v2/resize:fit:566/1*n-FPAObgPCDmxNKeGqyWvw.jpeg"
                  }
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                />
              </Button>
            }
          />

          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              disabled={isPending}
              className="text-destructive focus:text-destructive"
              onClick={handleLogOut}
            >
              Log out
              <LogOut className="ml-auto size-4" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 size-full cursor-default bg-black/50"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div
            id="mobile-dashboard-sidebar"
            className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto bg-background shadow-xl"
          >
            <ScrollArea className="h-full w-full">
              <Sidebar
                currentUser={currentUser}
                onNavigate={() => setIsSidebarOpen(false)}
                className="w-full!"
              />
            </ScrollArea>
          </div>
        </div>
      )}
    </>
  );
}
