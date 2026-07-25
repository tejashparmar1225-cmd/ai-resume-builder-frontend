import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import { Bell, CheckCheck, Loader2, Menu, Trash2} from "lucide-react";

import UserMenu from "@/components/navbar/UserMenu";
import ThemeToggle from "@/components/common/ThemeToggle";
//import NotificationList from "@/components/notifications/NotificationList";

import { Button } from "@/components/ui/button";

import notificationService from "@/services/notification.service";

const pageTitleMap = {
  "/dashboard": "Dashboard",
  "/dashboard/resume-builder": "Resume Builder",
  "/dashboard/templates": "Resume Templates",
  "/dashboard/job-matcher": "Job Matcher",
  "/dashboard/saved-jobs": "Saved Jobs",
  "/dashboard/analytics": "Analytics",
  "/dashboard/subscription": "Subscription",
  "/dashboard/notifications": "Notifications",
  "/dashboard/profile": "Profile",
  "/dashboard/settings": "Settings",
};

const getPageTitle = (pathname) => {
  if (pageTitleMap[pathname]) return pageTitleMap[pathname];
  if (pathname.startsWith("/dashboard/resume-preview")) return "Resume Preview";
  if (pathname.startsWith("/dashboard/resume-builder")) return "Resume Builder";
  if (pathname.startsWith("/dashboard/job-matcher")) return "Job Matcher";
  return "Dashboard";
};

const getNotificationId = (notification) => {
  return notification?._id || notification?.id;
};

const formatNotificationTime = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);
  const diffMs = Date.now() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString();
};

const DashboardHeader = ({ onMenuClick }) => {
  const location = useLocation();

  const dropdownRef = useRef(null);
  const isMountedRef = useRef(false);

  const [notifications, setNotifications] = useState([]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [isBulkActionLoading, setIsBulkActionLoading] = useState(false);

  const unreadCount = useMemo(() => {
    return notifications.filter((notification) => {
      return !(notification.read ?? notification.isRead);
    }).length;
  }, [notifications]);

  const latestNotifications = useMemo(() => {
    return notifications.slice(0, 6);
  }, [notifications]);

  const fetchNotifications = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) {
        setNotificationsLoading(true);
      }

      const response = await notificationService.getNotifications();

      const fetchedData =
        response?.data?.notifications || response?.notifications || [];

      if (isMountedRef.current) {
        setNotifications(fetchedData);
      }
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      if (isMountedRef.current && showLoader) {
        setNotificationsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;

    fetchNotifications(true);

    const interval = setInterval(() => {
      fetchNotifications(false);
    }, 30000);

    return () => {
      isMountedRef.current = false;
      clearInterval(interval);
    };
  }, [fetchNotifications]);

  useEffect(() => {
    if (!notificationsOpen) return;

    const handleClickOutside = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [notificationsOpen]);

  const handleMenuClick = () => {
    if (onMenuClick) {
      onMenuClick();
      return;
    }

    window.dispatchEvent(new CustomEvent("dashboard:open-mobile-sidebar"));
  };

  const handleNotificationsToggle = () => {
    const willOpen = !notificationsOpen;

    setNotificationsOpen(willOpen);

    if (willOpen) {
      fetchNotifications(false);
    }
  };

  const handleMarkAllRead = async () => {
    if (unreadCount === 0) return;

    try {
      setIsBulkActionLoading(true);

      await notificationService.markAllAsRead();

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          read: true,
          isRead: true,
          readAt: notification.readAt || new Date().toISOString(),
        }))
      );
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    } finally {
      setIsBulkActionLoading(false);
    }
  };

  const handleDelete = async (notificationId) => {
    try {
      await notificationService.deleteNotification(notificationId);

      setNotifications((prev) =>
        prev.filter(
          (notification) => getNotificationId(notification) !== notificationId
        )
      );
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {getPageTitle(location.pathname)}
            </h1>
            <p className="hidden text-xs font-medium text-slate-400 dark:text-slate-500 sm:block">
              Build better resumes and match better jobs.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Notification Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={handleNotificationsToggle}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              aria-label="Open notifications"
              aria-expanded={notificationsOpen}
            >
              <Bell className="h-4 w-4" />

              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground ring-2 ring-white dark:ring-slate-950">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-3 w-[min(calc(100vw-2rem),24rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                      Notifications
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {unreadCount > 0
                        ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""
                        }`
                        : "You are all caught up"}
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleMarkAllRead}
                    disabled={unreadCount === 0 || isBulkActionLoading}
                    className="h-8 px-2 text-xs"
                  >
                    <CheckCheck className="mr-1.5 h-3.5 w-3.5" />
                    Mark read
                  </Button>
                </div>

                <div className="max-h-[420px] overflow-y-auto p-3">
                  {notificationsLoading ? (
                    <div className="flex items-center justify-center py-10 text-slate-500 dark:text-slate-400">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      <span className="text-sm">Loading notifications...</span>
                    </div>
                  ) : latestNotifications.length === 0 ? (
                    <div className="py-10 text-center">
                      <Bell className="mx-auto mb-3 h-9 w-9 text-slate-300 dark:text-slate-700" />
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                        No Notifications
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        You are completely caught up.
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {latestNotifications.map((notification) => {
                        const notificationId = getNotificationId(notification);
                        const isUnread = !notification.read;

                        return (
                          <div
                            key={notificationId}
                            className="group relative flex gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-900"
                          >
                            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                              <Bell className="h-4 w-4" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="line-clamp-1 text-sm font-bold text-slate-900 dark:text-slate-50">
                                  {notification.title || "Notification"}
                                </h3>

                                {isUnread && (
                                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                                )}
                              </div>

                              <p className="mt-1 line-clamp-2 text-xs font-medium leading-5 text-slate-500 dark:text-slate-400">
                                {notification.message ||
                                  notification.description ||
                                  "You have a new notification."}
                              </p>

                              <p className="mt-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                                {formatNotificationTime(
                                  notification.createdAt || notification.updatedAt
                                )}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDelete(notificationId)}
                              className="absolute right-2 top-2 hidden rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500 group-hover:block dark:hover:bg-red-950/30"
                              aria-label="Delete notification"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="border-l border-slate-200 pl-2 dark:border-slate-800">
            <UserMenu />
          </div>
        </div>
      </div>
    </header>
  );
};

DashboardHeader.propTypes = {
  onMenuClick: PropTypes.func,
};

export default DashboardHeader;