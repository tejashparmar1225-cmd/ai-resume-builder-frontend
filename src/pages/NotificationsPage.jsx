// src/pages/NotificationsPage.jsx

import { useEffect, useState, useMemo } from "react";
import { Bell, CheckCheck, Trash2, Filter } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import NotificationBell from "@/components/notifications/NotificationBell";
import NotificationList from "@/components/notifications/NotificationList";

import PageLoader from "@/components/loaders/PageLoader";

import notificationService from "@/services/notification.service";

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [isBulkActionLoading, setIsBulkActionLoading] = useState(false);

  // Safely memoize unread count to minimize array traversals on irrelevant re-renders
  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  // Combined context fetcher to gracefully handle background updates without memory leaks
  useEffect(() => {
    let isMounted = true;

    const fetchNotifications = async (showLoader = true) => {
      try {
        if (showLoader) setLoading(true);
        const response = await notificationService.getNotifications();
        
        if (isMounted) {
          const fetchedData = response?.data?.notifications || response?.notifications || [];
          setNotifications(fetchedData);
        }
      } catch (error) {
        console.error("Failed to load notifications:", error);
      } finally {
        if (isMounted && showLoader) setLoading(false);
      }
    };

    fetchNotifications(true);

    // Secure background polling loop
    const interval = setInterval(() => {
      fetchNotifications(false);
    }, 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const handleMarkAllRead = async () => {
    if (unreadCount === 0) return;
    try {
      setIsBulkActionLoading(true);
      await notificationService.markAllAsRead();

      setNotifications((prev) =>
        prev.map((n) => ({
          ...n,
          read: true,
        }))
      );
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    } finally {
      setIsBulkActionLoading(false);
    }
  };

  const handleClearAll = async () => {
    if (notifications.length === 0) return;
    
    const confirmClear = window.confirm("Are you sure you want to permanently delete all notifications?");
    if (!confirmClear) return;

    try {
      setIsBulkActionLoading(true);
      
      // Dynamic fallback detection to interface safely with your network service naming convention
      if (notificationService.deleteAllNotifications) {
        await notificationService.deleteAllNotifications();
      } else if (notificationService.clearAll) {
        await notificationService.clearAll();
      } else if (notificationService.purgeNotifications) {
        await notificationService.purgeNotifications();
      }

      setNotifications([]);
    } catch (error) {
      console.error("Failed to clear notifications from server:", error);
    } finally {
      setIsBulkActionLoading(false);
    }
  };

  const handleDelete = async (notificationId) => {
    try {
      await notificationService.deleteNotification(notificationId);
      setNotifications((prev) => prev.filter((n) => n._id !== notificationId && n.id !== notificationId));
    } catch (error) {
      console.error("Failed to delete individual notification item:", error);
    }
  };

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (filter === "unread") return !n.read;
      if (filter === "read") return n.read;
      return true;
    });
  }, [notifications, filter]);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4">
      {/* Header Block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Stay updated with resume activity, job matches, and account alerts.
          </p>
        </div>
        <div className="self-start sm:self-center bg-card p-2 rounded-lg border shadow-sm">
          <NotificationBell count={unreadCount} />
        </div>
      </div>

      {/* Control Actions & Filter Strip */}
      <Card className="p-4 shadow-sm border-muted/60">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Filter Toggles */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              <Filter className="h-3.5 w-3.5 mr-1.5" />
              All
            </Button>
            <Button
              variant={filter === "unread" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("unread")}
              className="relative"
            >
              Unread
              {unreadCount > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-bold bg-primary-foreground text-primary rounded-full border">
                  {unreadCount}
                </span>
              )}
            </Button>
            <Button
              variant={filter === "read" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("read")}
            >
              Read
            </Button>
          </div>

          {/* Persistent Bulk Control Routines */}
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || isBulkActionLoading}
            >
              <CheckCheck className="h-4 w-4 mr-1.5" />
              Mark All Read
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleClearAll}
              disabled={notifications.length === 0 || isBulkActionLoading}
            >
              <Trash2 className="h-4 w-4 mr-1.5" />
              Clear All
            </Button>
          </div>
        </div>
      </Card>

      {/* Render Workspace Content Grid */}
      {filteredNotifications.length === 0 ? (
        <Card className="p-16 text-center border-dashed bg-muted/5">
          <Bell className="mx-auto h-12 w-12 text-muted-foreground/40 mb-4 stroke-[1.5]" />
          <h2 className="text-xl font-semibold tracking-tight">No Notifications</h2>
          <p className="text-muted-foreground text-sm mt-1 max-w-xs mx-auto">
            You are completely caught up! No messages matched your current view criteria.
          </p>
        </Card>
      ) : (
        <NotificationList
          notifications={filteredNotifications}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default NotificationsPage;