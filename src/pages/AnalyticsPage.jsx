// src/pages/AnalyticsPage.jsx

import { useEffect, useState } from "react";
import { Download, Calendar, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import ResumeAnalytics from "@/components/analytics/ResumeAnalytics";
import MatchAnalytics from "@/components/analytics/MatchAnalytics";
import ApplicationChart from "@/components/analytics/ApplicationChart";
import SkillInsights from "@/components/analytics/SkillInsights";
import ATSChart from "@/components/dashboard/ATSChart";
import PageLoader from "@/components/loaders/PageLoader";

import analyticsService from "@/services/analytics.service";

const unwrapResponse = (response) => {
  return response?.data?.data || response?.data || response || {};
};

const toArray = (value) => {
  return Array.isArray(value) ? value : [];
};

const normalizeAnalytics = (response) => {
  const data = unwrapResponse(response);

  const dashboardStats = data.dashboardStats || data.dashboard || data.overview || {};
  const resumeAnalytics = data.resumeAnalytics || data.resumes || {};
  const matchAnalytics = data.matchAnalytics || data.matches || data.jobs || {};
  const applicationAnalytics = data.applicationAnalytics || data.applications || {};
  const skillInsights = data.skillInsights || data.skills || matchAnalytics.skillInsights || {};

  return {
    careerGrowth: data.careerGrowth || {
      atsImprovement: data?.growth?.atsImprovement || dashboardStats?.growth?.atsImprovement || 0,
      matchImprovement: data?.growth?.matchImprovement || dashboardStats?.growth?.matchImprovement || 0,
    },
    atsHistory: toArray(data.atsHistory || resumeAnalytics.atsHistory || resumeAnalytics.scoreHistory),
    resumeAnalytics,
    matchAnalytics,
    applicationHistory: toArray(data.applicationHistory || applicationAnalytics.applicationHistory || applicationAnalytics.timeline || applicationAnalytics.monthlyApplications),
    skillMatch: skillInsights.skillMatch || skillInsights.matchPercentage || matchAnalytics.skillMatch || 0,
    missingSkills: toArray(skillInsights.missingSkills || matchAnalytics.missingSkills),
    trendingSkills: toArray(skillInsights.trendingSkills || skillInsights.topSkills),
    recommendations: toArray(skillInsights.recommendations || skillInsights.aiRecommendations || data.recommendations),
  };
};

const AnalyticsPage = () => {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [dateRange, setDateRange] = useState("30");

  useEffect(() => {
    let active = true;

    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const response = await analyticsService.getAnalytics({ dateRange });
        
        //console.log("Analytics response:", response);
        const normalizedData = normalizeAnalytics(response);

        // Only update state if this effect execution is still the current one
        if (active) {
          setAnalytics(normalizedData);
        }
      } catch (error) {
        console.error("Failed to load analytics:", error);
        if (active) {
          setAnalytics(normalizeAnalytics({}));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchAnalytics();

    // Clean-up function cancels state assignment if dateRange changes mid-flight
    return () => {
      active = false;
    };
  }, [dateRange]);

  const handleExport = async () => {
    try {
      if (typeof analyticsService.exportAnalyticsReport === "function") {
        await analyticsService.exportAnalyticsReport({ dateRange });
      } else {
        console.warn("exportAnalyticsReport method is not available in analytics.service.js");
      }
    } catch (error) {
      console.error("Export failed:", error);
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-6 w-full min-w-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Monitor your resume performance, ATS score, applications, and career growth.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border rounded-lg pl-10 pr-4 py-2 bg-background"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="365">Last Year</option>
            </select>
          </div>

          <Button onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Growth Summary */}
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-6 w-6 text-green-500" />
          <div>
            <h2 className="font-semibold">Career Growth Insights</h2>
            <p className="text-muted-foreground text-sm mt-1">
              ATS score improved by {analytics?.careerGrowth?.atsImprovement || 0}% and job match rate increased by {analytics?.careerGrowth?.matchImprovement || 0}% during the selected period.
            </p>
          </div>
        </div>
      </Card>

      {/* ATS + Resume Analytics */}
      <div className="grid gap-6 lg:grid-cols-2 min-w-0">
        <div className="w-full min-w-0">
          <ATSChart data={analytics?.atsHistory || []} />
        </div>
        <div className="w-full min-w-0">
          <ResumeAnalytics data={analytics?.resumeAnalytics || {}} />
        </div>
      </div>

      {/* Match + Applications */}
      <div className="grid gap-6 lg:grid-cols-2 min-w-0">
        <div className="w-full min-w-0">
          <MatchAnalytics data={analytics?.matchAnalytics || {}} />
        </div>
        <div className="w-full min-w-0">
          <ApplicationChart data={analytics?.applicationHistory || []} />
        </div>
      </div>

      {/* Skill Insights */}
      <div className="w-full min-w-0">
        <SkillInsights
          skillMatch={analytics?.skillMatch || 0}
          missingSkills={analytics?.missingSkills || []}
          trendingSkills={analytics?.trendingSkills || []}
          recommendations={analytics?.recommendations || []}
        />
      </div>
    </div>
  );
};

export default AnalyticsPage;