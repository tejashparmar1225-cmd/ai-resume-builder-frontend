import PropTypes from "prop-types";
import { Eye, Briefcase } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const statusVariants = {
  Applied: "secondary",
  Reviewing: "default",
  Interview: "success",
  Rejected: "destructive",
  Hired: "success",
};

const RecentApplications = ({ applications = [], onView }) => {
  if (!applications.length) {
    return (
      <EmptyState
        title="No Applications Yet"
        description="Your recent job applications will appear here."
      />
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 p-6 shadow-sm w-full">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          Recent Applications
        </h2>
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">
          Track your latest job applications.
        </p>
      </div>

      {/* Desktop Table View */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Company
              </th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Position
              </th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Match
              </th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Status
              </th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Applied
              </th>
              <th className="pb-3 text-right text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {applications.map((application) => (
              <tr
                key={application.id}
                className="group hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors"
              >
                {/* Company info */}
                <td className="py-3.5 vertical-middle">
                  <div className="flex items-center gap-3">
                    {application.logo ? (
                      <img
                        src={application.logo}
                        alt={`${application.company} logo`}
                        className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-800 object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500">
                        <Briefcase className="h-4 w-4" />
                      </div>
                    )}
                    <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      {application.company}
                    </span>
                  </div>
                </td>

                {/* Position */}
                <td className="py-3.5 text-sm font-medium text-slate-600 dark:text-slate-300 vertical-middle">
                  {application.jobTitle}
                </td>

                {/* Match Score Badge */}
                <td className="py-3.5 vertical-middle">
                  <span className="inline-flex items-center rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary dark:bg-primary/20">
                    {application.matchScore}%
                  </span>
                </td>

                {/* Status */}
                <td className="py-3.5 vertical-middle">
                  <Badge
                    variant={statusVariants[application.status] || "secondary"}
                    className="rounded-md font-semibold text-xs px-2 py-0.5"
                  >
                    {application.status}
                  </Badge>
                </td>

                {/* Date */}
                <td className="py-3.5 text-xs font-medium text-slate-400 dark:text-slate-500 vertical-middle">
                  {application.appliedDate}
                </td>

                {/* Row Action */}
                <td className="py-3.5 text-right vertical-middle">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onView?.(application)}
                    className="h-8 rounded-lg text-xs font-semibold px-3 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                  >
                    <Eye className="mr-1.5 h-3.5 w-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View */}
      <div className="grid grid-cols-1 gap-4 lg:hidden">
        {applications.map((application) => (
          <div
            key={application.id}
            className="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/30 p-4 shadow-2xs"
          >
            <div className="flex items-center gap-3">
              {application.logo ? (
                <img
                  src={application.logo}
                  alt={`${application.company} logo`}
                  className="h-11 w-11 rounded-xl border border-slate-200 dark:border-slate-800 object-cover"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500">
                  <Briefcase className="h-4 w-4" />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-50 truncate">
                  {application.jobTitle}
                </h3>
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-0.5 truncate">
                  {application.company}
                </p>
              </div>
            </div>

            {/* Badges Layout */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary dark:bg-primary/20">
                {application.matchScore}% Match
              </span>

              <Badge
                variant={statusVariants[application.status] || "secondary"}
                className="rounded-md font-semibold text-xs px-2 py-0.5"
              >
                {application.status}
              </Badge>
            </div>

            {/* Footer Metadata */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
              <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                Applied {application.appliedDate}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView?.(application)}
                className="h-8 rounded-lg text-xs font-semibold border-slate-200 dark:border-slate-800"
              >
                <Eye className="mr-1.5 h-3.5 w-3.5" />
                Details
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

RecentApplications.propTypes = {
  applications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      company: PropTypes.string.isRequired,
      jobTitle: PropTypes.string.isRequired,
      logo: PropTypes.string,
      status: PropTypes.string.isRequired,
      matchScore: PropTypes.number.isRequired,
      appliedDate: PropTypes.string.isRequired,
    })
  ),
  onView: PropTypes.func,
};

export default RecentApplications;