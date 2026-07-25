import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Settings,
  CreditCard,
  LayoutDashboard,
  Shield,
  LogOut,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import useAuthStore from "@/store/authStore";

const UserMenu = () => {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      navigate("/auth/login", {
        replace: true,
      });
    }
  };

  const displayName =
    user?.fullName ||
    user?.name ||
    "User";

  const initials = displayName
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const isAdmin = [
    "admin",
    "super-admin",
  ].includes(user?.role);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open user menu"
          className="group flex cursor-pointer items-center gap-2 rounded-full outline-none ring-offset-white transition-shadow focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 dark:ring-offset-slate-950"
        >
          <Avatar className="h-9 w-9 border border-slate-200 transition-colors group-hover:border-slate-300 dark:border-slate-800 dark:group-hover:border-slate-700">
            <AvatarImage
              src={user?.avatar}
              alt={`${displayName}'s profile picture`}
            />

            <AvatarFallback className="bg-slate-100 text-xs font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {initials || "U"}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="w-60 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-950 shadow-md animate-in fade-in-50 zoom-in-95 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50"
      >
        {/* User details */}
        <div className="flex flex-col gap-0.5 px-2.5 py-2">
          <p className="truncate text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {displayName}
          </p>

          {user?.email && (
            <p className="truncate text-xs font-medium text-slate-400 dark:text-slate-500">
              {user.email}
            </p>
          )}
        </div>

        <DropdownMenuSeparator className="my-1.5 bg-slate-100 dark:bg-slate-900" />

        {/* Admin menu */}
        {isAdmin ? (
          <DropdownMenuItem
            asChild
            className="cursor-pointer rounded-lg px-2.5 py-2 transition-colors focus:bg-sky-50/50 dark:focus:bg-sky-950/20"
          >
            <Link
              to="/admin"
              className="flex items-center text-xs font-bold text-sky-700 dark:text-sky-400"
            >
              <Shield
                className="mr-2.5 h-4 w-4 text-sky-500"
                strokeWidth={2.2}
              />
              Admin Dashboard
            </Link>
          </DropdownMenuItem>
        ) : (
          <>
            {/* Normal user menu */}
            <div className="space-y-0.5">
              <DropdownMenuItem
                asChild
                className="cursor-pointer rounded-lg px-2.5 py-2 transition-colors focus:bg-slate-50 dark:focus:bg-slate-900/60"
              >
                <Link
                  to="/dashboard"
                  className="flex items-center text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <LayoutDashboard
                    className="mr-2.5 h-4 w-4 text-slate-400 dark:text-slate-500"
                    strokeWidth={2.2}
                  />
                  Dashboard
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem
                asChild
                className="cursor-pointer rounded-lg px-2.5 py-2 transition-colors focus:bg-slate-50 dark:focus:bg-slate-900/60"
              >
                <Link
                  to="/dashboard/profile"
                  className="flex items-center text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <User
                    className="mr-2.5 h-4 w-4 text-slate-400 dark:text-slate-500"
                    strokeWidth={2.2}
                  />
                  Profile
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem
                asChild
                className="cursor-pointer rounded-lg px-2.5 py-2 transition-colors focus:bg-slate-50 dark:focus:bg-slate-900/60"
              >
                <Link
                  to="/dashboard/settings"
                  className="flex items-center text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <Settings
                    className="mr-2.5 h-4 w-4 text-slate-400 dark:text-slate-500"
                    strokeWidth={2.2}
                  />
                  Settings
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem
                asChild
                className="cursor-pointer rounded-lg px-2.5 py-2 transition-colors focus:bg-slate-50 dark:focus:bg-slate-900/60"
              >
                <Link
                  to="/dashboard/subscription"
                  className="flex items-center text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <CreditCard
                    className="mr-2.5 h-4 w-4 text-slate-400 dark:text-slate-500"
                    strokeWidth={2.2}
                  />
                  Subscription
                </Link>
              </DropdownMenuItem>
            </div>
          </>
        )}

        <DropdownMenuSeparator className="my-1.5 bg-slate-100 dark:bg-slate-900" />

        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer rounded-lg px-2.5 py-2 text-xs font-bold text-rose-600 transition-colors focus:bg-rose-50 dark:text-rose-400 dark:focus:bg-rose-950/30"
        >
          <LogOut
            className="mr-2.5 h-4 w-4 text-rose-500 dark:text-rose-400"
            strokeWidth={2.2}
          />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;