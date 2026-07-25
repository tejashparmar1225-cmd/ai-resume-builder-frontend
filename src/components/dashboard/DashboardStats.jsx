import PropTypes from "prop-types";
import {
  Target,
  Eye,
  Briefcase,
  Send,
  Sparkles,
  Crown,
} from "lucide-react";
import AnalyticsCard from "./AnalyticsCard";

const DashboardStats = ({ stats = {}, loading = false }) => {
  const cards = [
    {
      title: "ATS Score",
      value: `${stats?.atsScore || 0}%`,
      icon: Target,
      trend: "up",
      trendValue: "+8%",
      description: "Resume ATS optimization score",
    },
    {
      title: "Resume Views",
      value: stats?.resumeViews || 0,
      icon: Eye,
      trend: "up",
      trendValue: "+12%",
      description: "Recruiter profile visits",
    },
    {
      title: "Saved Jobs",
      value: stats?.jobMatches || 0,
      icon: Briefcase,
      trend: "up",
      trendValue: "+21%",
      description: "Jobs saved for tracking",
    },
    {
      title: "Applications",
      value: stats?.applicationsSent || 0,
      icon: Send,
      trend: "up",
      trendValue: "+15%",
      description: "Jobs applied successfully",
    },
    {
      title: "AI Credits",
      value: stats?.aiCredits || 0,
      icon: Sparkles,
      trend: "down",
      trendValue: "-5%",
      description: "Remaining monthly credits",
    },
    {
      title: "Subscription",
      value: stats?.subscriptionPlan || "Free",
      icon: Crown,
      description: "Current active plan",
    },
  ];

  return (
    <section aria-label="Dashboard Statistics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
        {cards.map((card) => (
          <AnalyticsCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            trend={card.trend}
            trendValue={card.trendValue}
            description={card.description}
            loading={loading}
          />
        ))}
      </div>
    </section>
  );
};

DashboardStats.propTypes = {
  stats: PropTypes.shape({
    atsScore: PropTypes.number,
    resumeViews: PropTypes.number,
    jobMatches: PropTypes.number,
    applicationsSent: PropTypes.number,
    aiCredits: PropTypes.number,
    subscriptionPlan: PropTypes.string,
  }),
  loading: PropTypes.bool,
};

export default DashboardStats;