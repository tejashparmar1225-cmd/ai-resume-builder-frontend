// src/services/notification.service.js

import notificationApi from "@/api/notification.api";

/* ==========================
   NOTIFICATIONS
========================== */

/**
 * Get Notifications
 */
export const getNotifications =
  async (params = {}) => {
    return await notificationApi.getNotifications(
      params
    );
  };

/**
 * Get Unread Count
 */
export const getUnreadCount =
  async () => {
    return await notificationApi.getUnreadCount();
  };

/**
 * Mark Notification As Read
 */
export const markAsRead =
  async (
    notificationId
  ) => {
    return await notificationApi.markAsRead(
      notificationId
    );
  };

/**
 * Mark All Notifications As Read
 */
export const markAllAsRead =
  async () => {
    return await notificationApi.markAllAsRead();
  };

/**
 * Delete Notification
 */
export const deleteNotification =
  async (
    notificationId
  ) => {
    return await notificationApi.deleteNotification(
      notificationId
    );
  };

/**
 * Clear All Notifications
 */
export const clearAllNotifications =
  async () => {
    return await notificationApi.clearAllNotifications();
  };

/* ==========================
   PREFERENCES
========================== */

/**
 * Get Notification Preferences
 */
export const getPreferences =
  async () => {
    return await notificationApi.getNotificationPreferences();
  };

/**
 * Update Notification Preferences
 */
export const updatePreferences =
  async (
    preferences
  ) => {
    return await notificationApi.updateNotificationPreferences(
      preferences
    );
  };

/* ==========================
   HELPERS
========================== */

/**
 * Filter Unread Notifications
 */
export const getUnreadNotifications =
  (
    notifications = []
  ) => {
    return notifications.filter(
      (
        notification
      ) => !notification.isRead
    );
  };

/**
 * Count Unread Notifications
 */
export const countUnreadNotifications =
  (
    notifications = []
  ) => {
    return notifications.filter(
      (
        notification
      ) => !notification.isRead
    ).length;
  };

/**
 * Latest Notifications
 */
export const getLatestNotifications =
  (
    notifications = [],
    limit = 5
  ) => {
    return [...notifications]
      .sort(
        (a, b) =>
          new Date(
            b.createdAt
          ) -
          new Date(
            a.createdAt
          )
      )
      .slice(0, limit);
  };

/**
 * Format Notification Date
 */
export const formatNotificationDate =
  (date) => {
    if (!date) return "";

    return new Date(
      date
    ).toLocaleString();
  };

/**
 * Group Notifications By Type
 */
export const groupNotificationsByType =
  (
    notifications = []
  ) => {
    return notifications.reduce(
      (
        groups,
        notification
      ) => {
        const type =
          notification.type ||
          "general";

        if (
          !groups[type]
        ) {
          groups[type] = [];
        }

        groups[type].push(
          notification
        );

        return groups;
      },
      {}
    );
  };

const notificationService = {
  getNotifications,
  getUnreadCount,

  markAsRead,
  markAllAsRead,

  deleteNotification,
  clearAllNotifications,

  getPreferences,
  updatePreferences,

  getUnreadNotifications,
  countUnreadNotifications,

  getLatestNotifications,

  formatNotificationDate,

  groupNotificationsByType,
};

export default notificationService;