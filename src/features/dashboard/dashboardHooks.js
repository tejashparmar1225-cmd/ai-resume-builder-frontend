// src/features/dashboard/dashboardHooks.js

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import analyticsService from "@/services/analytics.service";
import useDashboardSlice from "./dashboardSlice";

/* ==========================
   QUERY KEYS
========================== */

export const dashboardQueryKeys = {
  all: ["dashboard"],

  stats: () => [
    ...dashboardQueryKeys.all,
    "stats",
  ],

  resumeAnalytics: (resumeId) => [
    ...dashboardQueryKeys.all,
    "resume-analytics",
    resumeId,
  ],

  atsAnalytics: (resumeId) => [
    ...dashboardQueryKeys.all,
    "ats-analytics",
    resumeId,
  ],

  matchAnalytics: (resumeId) => [
    ...dashboardQueryKeys.all,
    "match-analytics",
    resumeId,
  ],

  applications: (params = {}) => [
    ...dashboardQueryKeys.all,
    "applications",
    params,
  ],

  skills: () => [
    ...dashboardQueryKeys.all,
    "skills",
  ],

  ai: () => [
    ...dashboardQueryKeys.all,
    "ai",
  ],

  activity: () => [
    ...dashboardQueryKeys.all,
    "activity",
  ],

  overview: ({
    resumeId,
    dateRange,
  }) => [
    ...dashboardQueryKeys.all,
    "overview",
    resumeId,
    dateRange,
  ],
};

/* ==========================
   DASHBOARD STATS
========================== */

export const useDashboardStats = () => {
  const setStats =
    useDashboardSlice(
      (state) => state.setStats
    );

  const query = useQuery({
    queryKey:
      dashboardQueryKeys.stats(),

    queryFn:
      analyticsService.getDashboardStats,
  });

  useEffect(() => {
    if (query.data) {
      setStats(
        query.data?.data ||
          query.data
      );
    }
  }, [query.data, setStats]);

  return query;
};

/* ==========================
   RESUME ANALYTICS
========================== */

export const useResumeAnalytics = (
  resumeId
) => {
  const setResumeAnalytics =
    useDashboardSlice(
      (state) =>
        state.setResumeAnalytics
    );

  const query = useQuery({
    queryKey:
      dashboardQueryKeys.resumeAnalytics(
        resumeId
      ),

    queryFn: () =>
      analyticsService.getResumeAnalytics(
        resumeId
      ),

    enabled: Boolean(resumeId),
  });

  useEffect(() => {
    if (query.data) {
      setResumeAnalytics(
        query.data?.data ||
          query.data
      );
    }
  }, [
    query.data,
    setResumeAnalytics,
  ]);

  return query;
};

/* ==========================
   ATS ANALYTICS
========================== */

export const useATSAnalytics = (
  resumeId
) => {
  const setATSAnalytics =
    useDashboardSlice(
      (state) =>
        state.setATSAnalytics
    );

  const query = useQuery({
    queryKey:
      dashboardQueryKeys.atsAnalytics(
        resumeId
      ),

    queryFn: () =>
      analyticsService.getATSAnalytics(
        resumeId
      ),

    enabled: Boolean(resumeId),
  });

  useEffect(() => {
    if (query.data) {
      setATSAnalytics(
        query.data?.data ||
          query.data
      );
    }
  }, [
    query.data,
    setATSAnalytics,
  ]);

  return query;
};

/* ==========================
   MATCH ANALYTICS
========================== */

export const useMatchAnalytics = (
  resumeId
) => {
  const setMatchAnalytics =
    useDashboardSlice(
      (state) =>
        state.setMatchAnalytics
    );

  const query = useQuery({
    queryKey:
      dashboardQueryKeys.matchAnalytics(
        resumeId
      ),

    queryFn: () =>
      analyticsService.getMatchAnalytics(
        resumeId
      ),

    enabled: Boolean(resumeId),
  });

  useEffect(() => {
    if (query.data) {
      setMatchAnalytics(
        query.data?.data ||
          query.data
      );
    }
  }, [
    query.data,
    setMatchAnalytics,
  ]);

  return query;
};

/* ==========================
   APPLICATION ANALYTICS
========================== */

export const useApplicationAnalytics =
  (params = {}) => {
    const setApplicationAnalytics =
      useDashboardSlice(
        (state) =>
          state.setApplicationAnalytics
      );

    const query = useQuery({
      queryKey:
        dashboardQueryKeys.applications(
          params
        ),

      queryFn: () =>
        analyticsService.getApplicationAnalytics(
          params
        ),
    });

    useEffect(() => {
      if (query.data) {
        setApplicationAnalytics(
          query.data?.data ||
            query.data
        );
      }
    }, [
      query.data,
      setApplicationAnalytics,
    ]);

    return query;
  };

/* ==========================
   SKILL INSIGHTS
========================== */

export const useSkillInsights =
  () => {
    const setSkillInsights =
      useDashboardSlice(
        (state) =>
          state.setSkillInsights
      );

    const query = useQuery({
      queryKey:
        dashboardQueryKeys.skills(),

      queryFn:
        analyticsService.getSkillInsights,
    });

    useEffect(() => {
      if (query.data) {
        setSkillInsights(
          query.data?.data ||
            query.data
        );
      }
    }, [
      query.data,
      setSkillInsights,
    ]);

    return query;
  };

/* ==========================
   AI ANALYTICS
========================== */

export const useAIAnalytics = () => {
  const setAIAnalytics =
    useDashboardSlice(
      (state) =>
        state.setAIAnalytics
    );

  const query = useQuery({
    queryKey:
      dashboardQueryKeys.ai(),

    queryFn:
      analyticsService.getAIAnalytics,
  });

  useEffect(() => {
    if (query.data) {
      setAIAnalytics(
        query.data?.data ||
          query.data
      );
    }
  }, [
    query.data,
    setAIAnalytics,
  ]);

  return query;
};

/* ==========================
   ACTIVITY ANALYTICS
========================== */

export const useActivityAnalytics =
  () => {
    const setActivityAnalytics =
      useDashboardSlice(
        (state) =>
          state.setActivityAnalytics
      );

    const query = useQuery({
      queryKey:
        dashboardQueryKeys.activity(),

      queryFn:
        analyticsService.getActivityAnalytics,
    });

    useEffect(() => {
      if (query.data) {
        setActivityAnalytics(
          query.data?.data ||
            query.data
        );
      }
    }, [
      query.data,
      setActivityAnalytics,
    ]);

    return query;
  };

/* ==========================
   COMPLETE DASHBOARD OVERVIEW
========================== */

export const useDashboardOverview =
  ({
    resumeId = null,
    dateRange = "30",
  } = {}) => {
    const setDashboardData =
      useDashboardSlice(
        (state) =>
          state.setDashboardData
      );

    const query = useQuery({
      queryKey:
        dashboardQueryKeys.overview({
          resumeId,
          dateRange,
        }),

      queryFn: async () => {
        const [
          stats,
          applicationAnalytics,
          skillInsights,
          aiAnalytics,
          activityAnalytics,
        ] = await Promise.all([
          analyticsService.getDashboardStats(),

          analyticsService.getApplicationAnalytics(
            {
              range: dateRange,
            }
          ),

          analyticsService.getSkillInsights(),

          analyticsService.getAIAnalytics(),

          analyticsService.getActivityAnalytics(),
        ]);

        let resumeAnalytics =
          null;

        let atsAnalytics = null;

        let matchAnalytics =
          null;

        if (resumeId) {
          [
            resumeAnalytics,
            atsAnalytics,
            matchAnalytics,
          ] = await Promise.all([
            analyticsService.getResumeAnalytics(
              resumeId
            ),

            analyticsService.getATSAnalytics(
              resumeId
            ),

            analyticsService.getMatchAnalytics(
              resumeId
            ),
          ]);
        }

        return {
          stats:
            stats?.data || stats,

          resumeAnalytics:
            resumeAnalytics?.data ||
            resumeAnalytics,

          atsAnalytics:
            atsAnalytics?.data ||
            atsAnalytics,

          matchAnalytics:
            matchAnalytics?.data ||
            matchAnalytics,

          applicationAnalytics:
            applicationAnalytics?.data ||
            applicationAnalytics,

          skillInsights:
            skillInsights?.data ||
            skillInsights,

          aiAnalytics:
            aiAnalytics?.data ||
            aiAnalytics,

          activityAnalytics:
            activityAnalytics?.data ||
            activityAnalytics,
        };
      },
    });

    useEffect(() => {
      if (query.data) {
        setDashboardData(
          query.data
        );
      }
    }, [
      query.data,
      setDashboardData,
    ]);

    return query;
  };

/* ==========================
   DASHBOARD FEATURE STATE
========================== */

export const useDashboardState =
  () => {
    return useDashboardSlice();
  };

/* ==========================
   DASHBOARD FILTERS
========================== */

export const useDashboardFilters =
  () => {
    const dateRange =
      useDashboardSlice(
        (state) => state.dateRange
      );

    const selectedResumeId =
      useDashboardSlice(
        (state) =>
          state.selectedResumeId
      );

    const selectedMetric =
      useDashboardSlice(
        (state) =>
          state.selectedMetric
      );

    const setDateRange =
      useDashboardSlice(
        (state) =>
          state.setDateRange
      );

    const setSelectedResumeId =
      useDashboardSlice(
        (state) =>
          state.setSelectedResumeId
      );

    const setSelectedMetric =
      useDashboardSlice(
        (state) =>
          state.setSelectedMetric
      );

    return {
      dateRange,
      selectedResumeId,
      selectedMetric,

      setDateRange,
      setSelectedResumeId,
      setSelectedMetric,
    };
  };

/* ==========================
   DASHBOARD SUMMARY
========================== */

export const useDashboardSummary =
  () => {
    const stats =
      useDashboardSlice(
        (state) => state.stats
      );

    const applicationAnalytics =
      useDashboardSlice(
        (state) =>
          state.applicationAnalytics
      );

    const aiAnalytics =
      useDashboardSlice(
        (state) =>
          state.aiAnalytics
      );

    return {
      totalResumes:
        stats?.totalResumes || 0,

      totalApplications:
        stats?.applications || 0,

      savedJobs:
        stats?.savedJobs || 0,

      avgATSScore:
        stats?.avgATSScore || 0,

      interviews:
        stats?.interviews || 0,

      offers:
        stats?.offers || 0,

      applicationAnalytics,

      aiAnalytics,
    };
  };