// src/api/notification.api.js

import api from "./axios";

/**
 * Get User Notifications
 */
export const getNotifications =
  async (params = {}) => {
    const response =
      await api.get(
        "/notifications",
        {
          params,
        }
      );

    return response.data;
  };

/**
 * Get Unread Notification Count
 */
export const getUnreadCount =
  async () => {
    const response =
      await api.get(
        "/notifications/unread-count"
      );

    return response.data;
  };

/**
 * Mark Notification As Read
 */
export const markAsRead =
  async (notificationId) => {
    const response =
      await api.patch(
        `/notifications/${notificationId}/read`
      );

    return response.data;
  };

/**
 * Mark All Notifications As Read
 */
export const markAllAsRead =
  async () => {
    const response =
      await api.patch(
        "/notifications/read-all"
      );

    return response.data;
  };

/**
 * Delete Notification
 */
export const deleteNotification =
  async (notificationId) => {
    const response =
      await api.delete(
        `/notifications/${notificationId}`
      );

    return response.data;
  };

/**
 * Clear All Notifications
 */
export const clearAllNotifications =
  async () => {
    const response =
      await api.delete(
        "/notifications"
      );

    return response.data;
  };

/**
 * Get Notification Preferences
 */
export const getNotificationPreferences =
  async () => {
    const response =
      await api.get(
        "/notifications/preferences"
      );

    return response.data;
  };

/**
 * Update Notification Preferences
 */
export const updateNotificationPreferences =
  async (preferences) => {
    const response =
      await api.patch(
        "/notifications/preferences",
        preferences
      );

    return response.data;
  };

const notificationApi = {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
  getNotificationPreferences,
  updateNotificationPreferences,
};

export default notificationApi;