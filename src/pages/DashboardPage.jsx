// src/pages/DashboardPage.jsx

import { useEffect, useState } from "react";

import DashboardStats from "@/components/dashboard/DashboardStats";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import RecentApplications from "@/components/dashboard/RecentApplications";
import ATSChart from "@/components/dashboard/ATSChart";

import ResumeAnalytics from "@/components/analytics/ResumeAnalytics";
import MatchAnalytics from "@/components/analytics/MatchAnalytics";
import AIUsageStats from "@/components/ai/AIUsageStats";

import DashboardSkeleton from "@/components/loaders/DashboardSkeleton";

import analyticsService from "@/services/analytics.service";

// Safe fallbacks to prevent components from receiving undefined values
const defaultDashboardState = {
  stats: {},
  atsHistory: [],
  resumeAnalytics: {},
  matchAnalytics: {},
  applications: [],
  activities: [],
  aiUsage: {},
};

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(defaultDashboardState);

  useEffect(() => {
    let active = true;

    const fetchDashboard = async () => {
      try {
        setLoading(true);

        /*
        const response = await analyticsService.getDashboardStats();
                
        // Unwrap axios response wrappers safely if they exist
        const rawData = response?.data?.data || response?.data || response;
        
        if (active && rawData) {
          setDashboardData({
            stats: rawData.stats || {},
            atsHistory: Array.isArray(rawData.atsHistory) ? rawData.atsHistory : [],
            resumeAnalytics: rawData.resumeAnalytics || {},
            matchAnalytics: rawData.matchAnalytics || {},
            applications: Array.isArray(rawData.applications) ? rawData.applications : [],
            activities: Array.isArray(rawData.activities) ? rawData.activities : [],
            aiUsage: rawData.aiUsage || {},
          });
        } */

        const data = await analyticsService.getDashboardStats();

        if (active && data) {
          setDashboardData({
            stats:
              data.stats || {},

            atsHistory:
              Array.isArray(data.atsHistory)
                ? data.atsHistory
                : [],

            resumeAnalytics:
              data.resumeAnalytics || {},

            matchAnalytics:
              data.matchAnalytics || {},

            applications:
              Array.isArray(data.applications)
                ? data.applications
                : [],

            activities:
              Array.isArray(data.activities)
                ? data.activities
                : [],

            aiUsage:
              data.aiUsage || {},
          });
        }
      } catch (error) {
        console.error("Dashboard fetch failed:", error);
        // On failure, fall back to safe empty objects/arrays instead of leaving state null
        if (active) {
          setDashboardData(defaultDashboardState);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    // Cleanup prevents setting state if user navigates away before API completes
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Track resumes, job matches, applications, and AI usage.
        </p>
      </div>

      {/* Stats Cards */}
      <DashboardStats stats={dashboardData.stats} />

      {/* Charts Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ATSChart data={dashboardData.atsHistory} />
        <ResumeAnalytics data={dashboardData.resumeAnalytics} />
      </div>

      {/* Match Analytics Section */}
      <MatchAnalytics data={dashboardData.matchAnalytics} />

      {/* Feeds Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentApplications applications={dashboardData.applications} />
        <ActivityFeed activities={dashboardData.activities} />
      </div>

      {/* AI Token/Usage Analytics */}
      <AIUsageStats usage={dashboardData.aiUsage} />
    </div>
  );
};

export default DashboardPage;