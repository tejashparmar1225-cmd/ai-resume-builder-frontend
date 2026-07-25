// src/pages/SettingsPage.jsx

import { useEffect, useState } from "react";
import {
  Bell,
  Shield,
  Lock,
  Trash2,
  Save,
  Loader2,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import settingsService from "@/services/settings.service";

const formatLabel = (key) => {
  const result = key.replace(/([A-Z])/g, " $1");
  return result.charAt(0).toUpperCase() + result.slice(1);
};

const defaultSettings = {
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    jobAlerts: true,
    weeklyReports: false,
  },
  privacy: {
    profilePublic: false,
    allowAnalytics: true,
  },
  security: {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  },
};

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("notifications");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [settings, setSettings] = useState(defaultSettings);

  const tabs = [
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "security", label: "Security", icon: Lock },
  ];

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setIsLoading(true);

        const savedSettings = await settingsService.getSettings();

        setSettings((prev) => ({
          ...prev,
          notifications: {
            ...prev.notifications,
            ...(savedSettings?.notifications || {}),
          },
          privacy: {
            ...prev.privacy,
            ...(savedSettings?.privacy || {}),
          },
        }));
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleChange = (section, field, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    try {
      setIsSaving(true);

      if (activeTab === "security") {
        const { currentPassword, newPassword, confirmPassword } =
          settings.security;

        if (!currentPassword || !newPassword || !confirmPassword) {
          alert("Please fill all password fields.");
          return;
        }

        if (newPassword !== confirmPassword) {
          alert("New password and confirm password do not match.");
          return;
        }

        await settingsService.changePassword({
          currentPassword,
          newPassword,
          confirmPassword,
        });

        setSettings((prev) => ({
          ...prev,
          security: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
          },
        }));

        alert("Password changed successfully.");
        return;
      }

      const savedSettings = await settingsService.updateSettings({
        notifications: settings.notifications,
        privacy: settings.privacy,
      });

      setSettings((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          ...(savedSettings?.notifications || {}),
        },
        privacy: {
          ...prev.privacy,
          ...(savedSettings?.privacy || {}),
        },
      }));

      alert("Settings saved successfully.");
    } catch (error) {
      console.error("Failed to save settings:", error);

      alert(
        error?.response?.data?.message ||
          "Failed to save settings. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleAccountDeletion = () => {
    const confirmation = window.confirm(
      "Are you absolutely sure you want to delete your account? This action is permanent and cannot be reversed."
    );

    if (confirmation) {
      console.log("Account deletion API is not connected yet.");
    }
  };

  const inputStyles =
    "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:opacity-50";

  const labelStyles =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground";

  const renderNotificationsTab = () => (
    <Card className="space-y-4 border-muted/70 bg-card p-4 shadow-sm sm:p-5">
      <div>
        <h3 className="text-lg font-bold tracking-tight text-foreground">
          Notification Preferences
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Choose which notifications you want to receive.
        </p>
      </div>

      <div className="divide-y divide-muted/60">
        {Object.entries(settings.notifications).map(([key, value]) => (
          <label
            key={key}
            className="group flex cursor-pointer items-center justify-between py-3 first:pt-0 last:pb-0"
          >
            <span className="text-sm font-medium text-foreground/90 transition-colors group-hover:text-foreground">
              {formatLabel(key)}
            </span>

            <input
              type="checkbox"
              disabled={isSaving}
              checked={value}
              onChange={(e) =>
                handleChange("notifications", key, e.target.checked)
              }
              className="h-4 w-4 cursor-pointer rounded border-input text-primary focus:ring-primary disabled:opacity-50"
            />
          </label>
        ))}
      </div>
    </Card>
  );

  const renderPrivacyTab = () => (
    <Card className="space-y-4 border-muted/70 bg-card p-4 shadow-sm sm:p-5">
      <div>
        <h3 className="text-lg font-bold tracking-tight text-foreground">
          Privacy Settings
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Manage your profile visibility and usage preferences.
        </p>
      </div>

      <div className="divide-y divide-muted/60">
        <label className="group flex cursor-pointer items-center justify-between gap-4 py-3 pt-0">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground/90">
              Public Profile
            </span>
            <span className="mt-0.5 text-xs text-muted-foreground">
              Allow recruiters to view your public resume profile.
            </span>
          </div>

          <input
            type="checkbox"
            disabled={isSaving}
            checked={settings.privacy.profilePublic}
            onChange={(e) =>
              handleChange("privacy", "profilePublic", e.target.checked)
            }
            className="h-4 w-4 cursor-pointer rounded border-input text-primary focus:ring-primary disabled:opacity-50"
          />
        </label>

        <label className="group flex cursor-pointer items-center justify-between gap-4 py-3 last:pb-0">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground/90">
              Usage Analytics
            </span>
            <span className="mt-0.5 text-xs text-muted-foreground">
              Help improve the app by sharing anonymous usage data.
            </span>
          </div>

          <input
            type="checkbox"
            disabled={isSaving}
            checked={settings.privacy.allowAnalytics}
            onChange={(e) =>
              handleChange("privacy", "allowAnalytics", e.target.checked)
            }
            className="h-4 w-4 cursor-pointer rounded border-input text-primary focus:ring-primary disabled:opacity-50"
          />
        </label>
      </div>
    </Card>
  );

  const renderSecurityTab = () => (
    <Card className="space-y-4 border-muted/70 bg-card p-4 shadow-sm sm:p-5">
      <div>
        <h3 className="text-lg font-bold tracking-tight text-foreground">
          Change Password
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Update your account password.
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <label className={labelStyles}>Current Password</label>
          <input
            type="password"
            disabled={isSaving}
            autoComplete="current-password"
            placeholder="••••••••"
            value={settings.security.currentPassword}
            onChange={(e) =>
              handleChange("security", "currentPassword", e.target.value)
            }
            className={inputStyles}
          />
        </div>

        <div>
          <label className={labelStyles}>New Password</label>
          <input
            type="password"
            disabled={isSaving}
            autoComplete="new-password"
            placeholder="••••••••"
            value={settings.security.newPassword}
            onChange={(e) =>
              handleChange("security", "newPassword", e.target.value)
            }
            className={inputStyles}
          />
        </div>

        <div>
          <label className={labelStyles}>Confirm New Password</label>
          <input
            type="password"
            disabled={isSaving}
            autoComplete="new-password"
            placeholder="••••••••"
            value={settings.security.confirmPassword}
            onChange={(e) =>
              handleChange("security", "confirmPassword", e.target.value)
            }
            className={inputStyles}
          />
        </div>
      </div>
    </Card>
  );

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSave}
      className="mx-auto max-w-6xl animate-in fade-in space-y-4 px-3 py-2 duration-200 sm:px-4 sm:py-3"
    >
      <div className="border-b border-muted/60 pb-3">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your notifications, privacy, and account security.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-4">
        <Card className="sticky top-3 border-muted/70 bg-card/60 p-2 shadow-sm backdrop-blur-sm lg:col-span-1">
          <nav className="scrollbar-none flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible lg:pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-2.5 whitespace-nowrap rounded-md px-3 py-2 text-left text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </Card>

        <div className="space-y-4 lg:col-span-3">
          {activeTab === "notifications" && renderNotificationsTab()}
          {activeTab === "privacy" && renderPrivacyTab()}
          {activeTab === "security" && renderSecurityTab()}

          <div className="flex flex-col items-center gap-3 border-t border-muted/40 pt-3 sm:flex-row sm:justify-between">
            <Button
              type="button"
              variant="destructive"
              disabled={isSaving}
              onClick={handleAccountDeletion}
              className="order-2 h-9 w-full text-xs font-semibold tracking-wide opacity-90 shadow-sm transition-opacity hover:opacity-100 sm:order-1 sm:w-auto"
            >
              <Trash2 className="mr-2 h-3.5 w-3.5" />
              Delete Account
            </Button>

            <Button
              type="submit"
              disabled={isSaving}
              className="order-1 h-9 w-full min-w-[130px] text-xs font-semibold tracking-wide shadow-sm sm:order-2 sm:w-auto"
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-3.5 w-3.5" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default SettingsPage;