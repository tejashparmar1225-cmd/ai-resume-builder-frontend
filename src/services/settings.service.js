// src/services/settings.service.js

import api from "@/api/axios";

const extractSettings = (response) => {
  return (
    response?.data?.data?.settings ||
    response?.data?.settings ||
    response?.data?.data ||
    response?.data
  );
};

const settingsService = {
  getSettings: async () => {
    const response = await api.get("/settings");
    return extractSettings(response);
  },

  updateSettings: async (payload) => {
    const response = await api.patch("/settings", payload);
    return extractSettings(response);
  },

  changePassword: async (payload) => {
    const response = await api.patch("/settings/password", payload);
    return response?.data;
  },
};

export default settingsService;