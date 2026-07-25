// src/store/notificationStore.js

import { create } from "zustand";
import notificationApi from "@/api/notification.api";

const useNotificationStore = create(
  (set, get) => ({
    // =========================
    // STATE
    // =========================

    notifications: [],
    unreadCount: 0,

    preferences: {
      emailNotifications: true,
      pushNotifications: true,
      jobRecommendations: true,
      marketingEmails: false,
      resumeUpdates: true,
    },

    isLoading: false,
    error: null,

    // =========================
    // FETCH NOTIFICATIONS
    // =========================

    fetchNotifications:
      async (params = {}) => {
        try {
          set({
            isLoading: true,
            error: null,
          });

          const response =
            await notificationApi.getNotifications(
              params
            );

          set({
            notifications:
              response.notifications ||
              response.data ||
              [],

            isLoading: false,
          });

          return response;
        } catch (error) {
          set({
            error:
              error.message ||
              "Failed to fetch notifications",

            isLoading: false,
          });

          throw error;
        }
      },

    // =========================
    // UNREAD COUNT
    // =========================

    fetchUnreadCount:
      async () => {
        try {
          const response =
            await notificationApi.getUnreadCount();

          set({
            unreadCount:
              response.count ||
              response.unreadCount ||
              0,
          });

          return response;
        } catch (error) {
          throw error;
        }
      },

    // =========================
    // MARK AS READ
    // =========================

    markAsRead:
      async (
        notificationId
      ) => {
        try {
          await notificationApi.markAsRead(
            notificationId
          );

          set((state) => ({
            notifications:
              state.notifications.map(
                (
                  notification
                ) =>
                  notification._id ===
                  notificationId
                    ? {
                        ...notification,
                        isRead: true,
                      }
                    : notification
              ),

            unreadCount:
              Math.max(
                0,
                state.unreadCount -
                  1
              ),
          }));
        } catch (error) {
          throw error;
        }
      },

    // =========================
    // MARK ALL AS READ
    // =========================

    markAllAsRead:
      async () => {
        try {
          await notificationApi.markAllAsRead();

          set((state) => ({
            notifications:
              state.notifications.map(
                (
                  notification
                ) => ({
                  ...notification,
                  isRead: true,
                })
              ),

            unreadCount: 0,
          }));
        } catch (error) {
          throw error;
        }
      },

    // =========================
    // DELETE NOTIFICATION
    // =========================

    deleteNotification:
      async (
        notificationId
      ) => {
        try {
          await notificationApi.deleteNotification(
            notificationId
          );

          set((state) => ({
            notifications:
              state.notifications.filter(
                (
                  notification
                ) =>
                  notification._id !==
                  notificationId
              ),
          }));
        } catch (error) {
          throw error;
        }
      },

    // =========================
    // CLEAR ALL
    // =========================

    clearAllNotifications:
      async () => {
        try {
          await notificationApi.clearAllNotifications();

          set({
            notifications: [],
            unreadCount: 0,
          });
        } catch (error) {
          throw error;
        }
      },

    // =========================
    // PREFERENCES
    // =========================

    fetchPreferences:
      async () => {
        try {
          const response =
            await notificationApi.getNotificationPreferences();

          set({
            preferences:
              response.preferences ||
              response,
          });

          return response;
        } catch (error) {
          throw error;
        }
      },

    updatePreferences:
      async (
        preferences
      ) => {
        try {
          const response =
            await notificationApi.updateNotificationPreferences(
              preferences
            );

          set({
            preferences:
              response.preferences ||
              preferences,
          });

          return response;
        } catch (error) {
          throw error;
        }
      },

    // =========================
    // HELPERS
    // =========================

    clearError: () => {
      set({
        error: null,
      });
    },

    resetNotifications:
      () => {
        set({
          notifications: [],
          unreadCount: 0,
          error: null,
        });
      },
  })
);

export default useNotificationStore;