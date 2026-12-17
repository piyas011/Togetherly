"use client";

import Link from "next/link";
import {
  LogIn,
  TicketCheck,
  UserPlus,
  UserRound,
  PlusCircle,
  CalendarDays,
  LogOut,
  LoaderCircle,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ProfileDropdown = () => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  // Logout Handler
  const handleLogout = async () => {
    await authClient.signOut();
  };

  return (
    <div className="flex items-center justify-end">
      {/* Loading State */}
      {isPending ? (
        <div className="flex h-11 w-28 items-center justify-center">
          <LoaderCircle
            size={23}
            className="animate-spin text-[#228B45] dark:text-[#22A052]"
          />
        </div>
      ) : user ? (
        /* Logged In User */
        <div className="flex items-center gap-3">
          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className="group size-11 rounded-full p-0 transition-all duration-300 hover:scale-105 hover:bg-[#F0FDF4] focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:hover:bg-[#22A052]/10"
                >
                  <Avatar className="size-10 border-2 border-transparent shadow-sm transition-all duration-300 group-hover:border-[#228B45] group-hover:shadow-[0_0_0_3px_rgba(34,139,69,0.12)] dark:group-hover:border-[#22A052]">
                    <AvatarImage src={user.image || ""} alt={user.name} />

                    <AvatarFallback className="bg-[#F0FDF4] text-sm font-bold text-[#228B45] transition-colors duration-300 group-hover:bg-[#228B45] group-hover:text-white dark:bg-[#14532D] dark:text-[#86EFAC] dark:group-hover:bg-[#22A052] dark:group-hover:text-white">
                      {user.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              }
            />

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-60 rounded-xl border border-gray-200 bg-white p-2 shadow-xl dark:border-gray-700 dark:bg-[#1F2937]"
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel className="px-3 py-2">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {user.name}
                  </p>

                  <p className="truncate text-xs font-normal text-gray-500 dark:text-gray-400">
                    {user.email}
                  </p>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                {/* <DropdownMenuItem
                  render={
                    <Link
                      href="/profile"
                      className="flex cursor-pointer items-center gap-3"
                    />
                  }
                >
                  <UserRound size={17} />
                  Profile
                </DropdownMenuItem> */}

                <DropdownMenuItem
                  render={
                    <Link
                      href="/create-event"
                      className="flex cursor-pointer items-center gap-3"
                    />
                  }
                >
                  <PlusCircle size={17} />
                  Create Event
                </DropdownMenuItem>

                <DropdownMenuItem
                  render={
                    <Link
                      href="/manage-events"
                      className="flex cursor-pointer items-center gap-3"
                    />
                  }
                >
                  <CalendarDays size={17} />
                  Manage Events
                </DropdownMenuItem>

                <DropdownMenuItem
                  render={
                    <Link
                      href="/joined-events"
                      className="flex cursor-pointer items-center gap-3"
                    />
                  }
                >
                  <TicketCheck size={17} />
                  Joined Events
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              {/* Dropdown Logout */}
              <DropdownMenuItem
                className="cursor-pointer gap-3 rounded-lg text-red-500 transition-colors focus:bg-red-50 focus:text-red-600 dark:focus:bg-red-500/10 dark:focus:text-red-400"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Logout Button */}
          <Button
            variant="destructive"
            onClick={handleLogout}
            className="h-10 rounded-full border-red-200 bg-white px-5 text-sm font-semibold text-red-600 shadow-sm transition-all duration-300 hover:border-red-500 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:bg-[#1F2937] dark:text-red-400 dark:hover:border-red-500 dark:hover:bg-red-500/10 dark:hover:text-red-400"
          >
            <LogOut size={17} strokeWidth={2} />
            Log Out
          </Button>
        </div>
      ) : (
        /* Logged Out User */
        <div className="flex items-center gap-3">
          {/* Login Button */}
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-5 text-sm font-semibold text-[#111827] shadow-sm transition-all duration-300 hover:border-[#228B45] hover:bg-[#F0FDF4] hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:border-[#374151] dark:bg-[#1F2937] dark:text-[#F9FAFB] dark:hover:border-[#22A052] dark:hover:bg-[#22A052]/10 dark:hover:text-[#22A052]"
          >
            <LogIn size={17} aria-hidden="true" />
            <span>Login</span>
          </Link>

          {/* Sign Up Button */}
          <Link
            href="/signup"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#228B45] px-5 text-sm font-semibold text-white shadow-md shadow-[#228B45]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b7137] hover:shadow-lg hover:shadow-[#228B45]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:bg-[#22A052] dark:hover:bg-[#1c8b46]"
          >
            <UserPlus size={17} aria-hidden="true" />
            <span>Sign Up</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
