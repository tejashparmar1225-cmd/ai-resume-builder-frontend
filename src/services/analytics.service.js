// src/services/analytics.service.js

import analyticsApi from "@/api/analytics.api";

/* ==========================
   RESPONSE HELPERS
========================== */

const unwrapApiData = (response) => {
  return response?.data?.data || response?.data || response || {};
};

const toArray = (value) => {
  return Array.isArray(value) ? value : [];
};

/* ==========================
   MAIN USER ANALYTICS
========================== */

export const getAnalytics = async (params = {}) => {
  const response = await analyticsApi.getDashboardStats(params);

  const dashboardData = unwrapApiData(response);

  const resumes = dashboardData?.resumes || {};
  const jobs = dashboardData?.jobs || {};
  const ai = dashboardData?.ai || {};
  const subscription = dashboardData?.subscription || null;

  const applicationStats =
    jobs?.applications || {};

  return {
    dashboardStats: dashboardData,

    resumeAnalytics: {
      ...resumes,
      summary: {
        totalResumes: resumes?.total || 0,
        averageATS: resumes?.averageATS || 0,
        totalDownloads: resumes?.totalDownloads || 0,
        totalViews: resumes?.totalViews || 0,
      },
    },

    matchAnalytics: {
      ...jobs,
      savedJobs: jobs?.saved || 0,
      applications: applicationStats,
    },

    applicationAnalytics: applicationStats,

    skillInsights: {
      skillMatch: jobs?.skillMatch || 0,
      missingSkills: toArray(jobs?.missingSkills),
      trendingSkills: toArray(jobs?.trendingSkills),
      recommendations: toArray(jobs?.recommendations),
    },

    aiAnalytics: ai,

    activityAnalytics: {},

    subscription,

    atsHistory: toArray(resumes?.atsHistory || resumes?.scoreHistory),

    applicationHistory: toArray(
      applicationStats?.applicationHistory ||
        applicationStats?.timeline ||
        applicationStats?.monthlyApplications
    ),

    careerGrowth: {
      atsImprovement:
        dashboardData?.careerGrowth?.atsImprovement ||
        dashboardData?.growth?.atsImprovement ||
        0,

      matchImprovement:
        dashboardData?.careerGrowth?.matchImprovement ||
        dashboardData?.growth?.matchImprovement ||
        0,
    },

    summary: buildAnalyticsSummary(dashboardData),
  };
};

/* ==========================
   DASHBOARD
========================== */

/*export const getDashboardStats =
  async (params = {}) => {
    return await analyticsApi.getDashboardStats(params);
  }; */

export const getDashboardStats =
  async (params = {}) => {
    const response =
      await analyticsApi.getDashboardStats(params);

    const dashboardData =
      unwrapApiData(response);

    const resumes =
      dashboardData?.resumes || {};

    const jobs =
      dashboardData?.jobs || {};

    const applications =
      jobs?.applications || {};

    const ai =
      dashboardData?.ai || {};

    const subscription =
      dashboardData?.subscription || null;

    const totalApplications =
      applications?.total ||
      applications?.totalApplications ||
      0;

    return {
      stats: {
        atsScore:
          resumes?.averageATS || 0,

        resumeViews:
          resumes?.totalViews || 0,

        jobMatches:
          jobs?.saved || 0,

        applicationsSent:
          totalApplications,

        aiCredits:
          subscription?.remainingAICredits ??
          ai?.remainingCredits ??
          0,

        subscriptionPlan:
          subscription?.plan || "Free",
      },

      resumeAnalytics: {
        ...resumes,

        summary: {
          totalResumes:
            resumes?.total || 0,

          averageATS:
            resumes?.averageATS || 0,

          totalDownloads:
            resumes?.totalDownloads || 0,

          totalViews:
            resumes?.totalViews || 0,
        },
      },

      matchAnalytics: {
        ...jobs,

        savedJobs:
          jobs?.saved || 0,

        applications,
      },

      applications:
        Array.isArray(applications?.recentApplications)
          ? applications.recentApplications
          : [],

      activities: [],

      atsHistory:
        Array.isArray(resumes?.atsHistory)
          ? resumes.atsHistory
          : [],

      aiUsage:
        ai || {},

      subscription,
    };
  };
  

/* ==========================
   COMPATIBILITY METHODS
   These avoid calling forbidden routes.
========================== */

export const getResumeAnalytics =
  async (params = {}) => {
    const analytics = await getAnalytics(params);
    return analytics.resumeAnalytics;
  };

export const getATSAnalytics =
  async (params = {}) => {
    const analytics = await getAnalytics(params);
    return {
      atsHistory: analytics.atsHistory,
      averageATS:
        analytics.resumeAnalytics?.averageATS ||
        analytics.resumeAnalytics?.summary?.averageATS ||
        0,
    };
  };

export const getMatchAnalytics =
  async (params = {}) => {
    const analytics = await getAnalytics(params);
    return analytics.matchAnalytics;
  };

export const getApplicationAnalytics =
  async (params = {}) => {
    const analytics = await getAnalytics(params);
    return analytics.applicationAnalytics;
  };

export const getSkillInsights =
  async (params = {}) => {
    const analytics = await getAnalytics(params);
    return analytics.skillInsights;
  };

export const getAIAnalytics =
  async (params = {}) => {
    const analytics = await getAnalytics(params);
    return analytics.aiAnalytics;
  };

export const getActivityAnalytics =
  async () => {
    return {};
  };

/* ==========================
   CHART HELPERS
========================== */

export const formatATSChartData =
  (analytics) => {
    if (!analytics?.scoreHistory) {
      return [];
    }

    return analytics.scoreHistory.map(
      (item) => ({
        date: item.date,
        score: item.score,
      })
    );
  };

export const formatApplicationChartData =
  (applications) => {
    if (!Array.isArray(applications)) {
      return [];
    }

    return applications.map(
      (item) => ({
        month: item.month,
        applications: item.applications,
      })
    );
  };

export const formatSkillChartData =
  (skills) => {
    if (!skills?.topSkills) {
      return [];
    }

    return skills.topSkills.map(
      (skill) => ({
        name: skill.name,
        count: skill.count,
      })
    );
  };

/* ==========================
   SUMMARY HELPERS
========================== */

export const buildAnalyticsSummary =
  (dashboardData) => {
    const resumes =
      dashboardData?.resumes || {};

    const jobs =
      dashboardData?.jobs || {};

    const applications =
      jobs?.applications || {};

    return {
      totalResumes:
        dashboardData?.totalResumes ||
        resumes?.total ||
        0,

      avgATSScore:
        dashboardData?.avgATSScore ||
        resumes?.averageATS ||
        0,

      savedJobs:
        dashboardData?.savedJobs ||
        jobs?.saved ||
        0,

      applications:
        dashboardData?.applications ||
        applications?.total ||
        applications?.totalApplications ||
        0,

      interviews:
        dashboardData?.interviews ||
        applications?.interviews ||
        0,

      offers:
        dashboardData?.offers ||
        applications?.offers ||
        0,
    };
  };

/* ==========================
   EXPORT ANALYTICS REPORT
========================== */

export const exportAnalyticsReport =
  async (params = {}) => {
    const blob =
      await analyticsApi.exportAnalyticsReport({
        format: "pdf",
        dateRange: params?.dateRange || "30",
      });

    const url =
      window.URL.createObjectURL(
        new Blob(
          [blob],
          {
            type: "application/pdf",
          }
        )
      );

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `analytics-report-${params?.dateRange || "30"}-days.pdf`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);

    return true;
  };

const analyticsService = {
  getAnalytics,
  getDashboardStats,

  getResumeAnalytics,
  getATSAnalytics,
  getMatchAnalytics,
  getApplicationAnalytics,
  getSkillInsights,
  getAIAnalytics,
  getActivityAnalytics,

  formatATSChartData,
  formatApplicationChartData,
  formatSkillChartData,

  exportAnalyticsReport,

  buildAnalyticsSummary,
};

export default analyticsService;