import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  Shield,
  UserCheck,
  UserX,
  Trash2,
  RefreshCcw,
  User,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PageLoader from "@/components/loaders/PageLoader";

import useDebounce from "@/hooks/useDebounce";
import usePagination from "@/hooks/usePagination";
import adminApi from "@/api/admin.api";

// Standardized role & status style semantic dictionary maps
const STATUS_BADGE_MAP = {
  active: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-none",
  inactive: "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-400 shadow-none",
  suspended: "border-destructive/20 bg-destructive/10 text-destructive dark:text-red-400 shadow-none",
  pending: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-none",
};

const ROLE_BADGE_MAP = {
  admin: "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 shadow-none font-bold",
  "super-admin": "border-purple-500/20 bg-purple-500/10 text-purple-600 dark:text-purple-400 shadow-none font-bold",
  user: "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-normal",
};

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [actioningId, setActioningId] = useState(null); // Tracks active network updates per row

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [totalUsersCount, setTotalUsersCount] = useState(0);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    fetchUsersData();
  }, []);

  const extractUsersResponse = (response) => {
    const payload = response?.data || response || {};
    const usersList = payload?.data?.users || payload?.users || payload?.data || [];
    
    const total = 
      payload?.pagination?.totalUsers || 
      payload?.pagination?.total || 
      payload?.totalUsers || 
      (Array.isArray(usersList) ? usersList.length : 0);

    return {
      users: Array.isArray(usersList) ? usersList : [],
      totalUsers: total,
    };
  };

  const fetchUsersData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      else setIsRefreshing(true);

      const response = await adminApi.getUsers({
        page: 1,
        limit: 100,
      });

      const result = extractUsersResponse(response);
      setUsers(result.users);
      setTotalUsersCount(result.totalUsers);
    } catch (error) {
      console.error("User provisioning layer indexing core telemetry pipe exception:", error);
      setUsers([]);
      setTotalUsersCount(0);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };


  const getUserName = (user) => {
    return (
      user?.name ||
      user?.fullName ||
      user?.profile?.name ||
      "Unknown User"
    );
  };

  const getUserEmail = (user) => {
    return user?.email || "-";
  };

  const getUserRole = (user) => {
    return user?.role || "user";
  };

  const getUserStatus = (user) => {
    return user?.status || "active";
  };

  const getUserPlan = (user) => {
    return (
      user?.plan ||
      user?.subscription?.plan ||
      user?.subscription?.planName ||
      user?.currentSubscription?.plan ||
      "free"
    );
  };


  // High-performance single-pass validation parsing execution context for metric cards
  const userMetricsSummary = useMemo(() => {
    const safeUsers = Array.isArray(users) ? users : [];
    let activeUsers = 0;
    let suspendedUsers = 0;
    let adminUsers = 0;

    safeUsers.forEach((user) => {
      const status = user?.status || "active";
      const role = user?.role || "user";

      if (status === "active") activeUsers++;
      else if (status === "suspended") suspendedUsers++;

      if (role === "admin") adminUsers++;
    });

    return {
      totalUsers: totalUsersCount || safeUsers.length,
      activeUsers,
      suspendedUsers,
      adminUsers,
    };
  }, [users, totalUsersCount]);

  // Combined real-time search string and cluster property filtration pipeline
  const filteredUsers = useMemo(() => {
    const safeUsers = Array.isArray(users) ? users : [];
    const searchTarget = debouncedSearch.toLowerCase().trim();

    return safeUsers.filter((user) => {
      /*const name = (user.name || user.fullName || "").toLowerCase();
      const email = (user.email || "").toLowerCase();
      const role = user.role || "user";
      const status = user.status || "active"; */

      const name = getUserName(user).toLowerCase();
      const email = getUserEmail(user).toLowerCase();
      const role = getUserRole(user);
      const status = getUserStatus(user);

      if (roleFilter !== "all" && role !== roleFilter) return false;
      if (statusFilter !== "all" && status !== statusFilter) return false;

      if (searchTarget && !name.includes(searchTarget) && !email.includes(searchTarget)) {
        return false;
      }

      return true;
    });
  }, [users, debouncedSearch, roleFilter, statusFilter]);

  // Hook controlled layout splitting framework mapping configuration 
  const {
    paginatedData,
    currentPage,
    totalPages,
    startItem,
    endItem,
    nextPage,
    previousPage,
    hasNextPage,
    hasPreviousPage,
  } = usePagination(filteredUsers, 10);

  const handleStatusChange = async (userId, status) => {
    if (actioningId) return;
    try {
      setActioningId(userId);
      //await adminApi.updateUserStatus(userId, status);

      await adminApi.updateUserStatus(userId, {
        status,
        reason:
          status === "suspended"
            ? "Suspended by admin"
            : "Activated by admin",
      });

      setUsers((prev) =>
        prev.map((user) => (user._id === userId ? { ...user, status } : user))
      );
    } catch (error) {
      console.error("Downstream link block failed mutating identity matrix status:", error);
    } finally {
      setActioningId(null);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (actioningId) return;
    const confirmed = window.confirm("Are you sure you want to permanently delete this user account?");
    if (!confirmed) return;

    try {
      setActioningId(userId);
      //await adminApi.deleteUser(userId);
      await adminApi.deleteUser(userId, {
        reason: "Deleted by admin",
      });
      setUsers((prev) => prev.filter((user) => user._id !== userId));
    } catch (error) {
      console.error("Downstream failure structural link pipeline pruning row exception:", error);
    } finally {
      setActioningId(null);
    }
  };

  if (loading) {
    return <PageLoader message="Compiling account authority directory registry records..." />;
  }

  return (
    <div className="space-y-6 p-1 animate-fade-in">
      
      {/* Control Panel System Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-900 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Users
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            Manage users, roles, account status, and subscription plans.
          </p>
        </div>

        <div>
          <Button
            variant="outline"
            onClick={() => fetchUsersData(true)}
            disabled={isRefreshing || actioningId !== null}
            className="h-9 text-xs font-bold px-3.5 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm active:scale-95 transition-all w-full sm:w-auto"
          >
            <RefreshCcw className={`mr-2 h-3.5 w-3.5 text-slate-500 ${isRefreshing ? "animate-spin text-primary" : ""}`} />
            <span>Refresh</span>
          </Button>
        </div>
      </div>

      {/* Account KPI Status Dashboard Blocks */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Users", val: userMetricsSummary.totalUsers, icon: Users, text: " Registered accounts" },
          { title: "Active Users", val: userMetricsSummary.activeUsers, icon: UserCheck, text: "Active accounts" },
          { title: "Suspended Users", val: userMetricsSummary.suspendedUsers, icon: UserX, text: "Restricted accounts" },
          { title: "Admin Users", val: userMetricsSummary.adminUsers, icon: Shield, text: "Admin accounts" }
        ].map((block, idx) => {
          const IconComponent = block.icon;
          return (
            <Card key={idx} className="p-5 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-start justify-between">
                <div className="space-y-2 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 truncate">{block.title}</p>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-mono truncate">{block.val}</h2>
                  <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 truncate">{block.text}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all flex-shrink-0">
                  <IconComponent className="h-4 w-4 text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Advanced Scope Query Constraint Filter Unit */}
      <Card className="p-4 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background pl-9 pr-4 text-xs font-medium text-slate-800 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary transition-all shadow-none"
            />
          </div>

          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer"
            >
              <option value="all">All Roles</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Main Core Directory Table Framework Grid */}
      <Card className="p-6 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm overflow-hidden">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 dark:border-slate-900 pb-4">
          <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
            User Accounts
          </h2>
          <Badge variant="outline" className="text-[10px] font-bold px-2 py-0.5 rounded-md border-slate-200 dark:border-slate-800 text-slate-400">
            Showing {filteredUsers.length > 0 ? `${startItem} - ${endItem}` : "0"} of {filteredUsers.length} targets match
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-900">
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">User</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Role</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Plan</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Status</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Joined</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length > 0 ? (
                paginatedData.map((user) => {
                  const isRowActioning = actioningId === user._id;
                  return (
                    <TableRow key={user._id} className="border-slate-100 dark:border-slate-900/60 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 group">
                      <TableCell>
                        <div className="min-w-[180px] max-w-[280px] truncate">
                          <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate inline-flex items-center gap-1.5">
                            <User className="h-3 w-3 text-slate-400" />
                           {/* {user.name || user.fullName || "Unknown User"} */}
                            {getUserName(user)}
                          </p>
                          <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 truncate mt-0.5 font-mono">
                           {/* {user.email} */}
                           {getUserEmail(user)}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge className={`text-[10px] tracking-wide px-1.5 py-0 rounded-md border ${ROLE_BADGE_MAP[getUserRole(user).toLowerCase()] || ROLE_BADGE_MAP.user}`}>
                      {/*  <Badge className={`text-[10px] tracking-wide px-1.5 py-0 rounded-md border ${ROLE_BADGE_MAP[user.role?.toLowerCase()] || ROLE_BADGE_MAP.user}`}> */}
                         {/* {user.role || "user"} */}
                         {getUserRole(user)}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 capitalize">
                      {/*  {user.plan || user.subscription?.plan || "free tier"} */}
                      {getUserPlan(user)}
                      </TableCell>

                      <TableCell>
                          <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md ${STATUS_BADGE_MAP[getUserStatus(user).toLowerCase()] || STATUS_BADGE_MAP.active}`}> 
                      {/*  <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md ${STATUS_BADGE_MAP[user.status?.toLowerCase()] || STATUS_BADGE_MAP.active}`}> 
                          {user.status || "active"} */}
                          {getUserStatus(user)}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN") : "-"}
                      </TableCell>

                      <TableCell>
                        <div className="flex justify-end gap-1.5">
                          {user.status === "suspended" ? (
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={isRowActioning}
                              onClick={() => handleStatusChange(user._id, "active")}
                              className="h-7 text-[10px] font-bold border-emerald-200 dark:border-emerald-950/60 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-950 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-all shadow-none px-2.5"
                            >
                              Activate
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={isRowActioning}
                              onClick={() => handleStatusChange(user._id, "suspended")}
                              className="h-7 text-[10px] font-bold text-slate-500 hover:text-red-600 dark:hover:text-red-400 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-all shadow-none px-2.5"
                            >
                              Suspend
                            </Button>
                          )}

                          <Button
                            size="sm"
                            variant="destructive"
                            disabled={isRowActioning}
                            onClick={() => handleDeleteUser(user._id)}
                            className="h-7 w-7 p-0 shadow-none bg-red-500/10 hover:bg-destructive dark:bg-red-500/5 text-destructive hover:text-white dark:border-red-950/40 border transition-all"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Unified Pagination Controller Footnote Grid */}
        <div className="mt-5 pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-900">
          <Button
            variant="outline"
            onClick={previousPage}
            disabled={!hasPreviousPage || actioningId !== null}
            className="h-8 text-[11px] font-bold border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm select-none"
          >
            Previous
          </Button>

          <span className="text-[11px] font-bold text-slate-400 font-mono tracking-wide uppercase">
            Page: {currentPage} / {totalPages || 1}
          </span>

          <Button
            variant="outline"
            onClick={nextPage}
            disabled={!hasNextPage || actioningId !== null}
            className="h-8 text-[11px] font-bold border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm select-none"
          >
            Next
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default UsersPage;