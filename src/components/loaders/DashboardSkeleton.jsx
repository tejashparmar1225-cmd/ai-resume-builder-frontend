const DashboardSkeleton = () => {
  return (
    <div className="space-y-6 w-full min-w-0 animate-pulse">
      
      {/* Dashboard Top Header Section Placeholder */}
      <div className="space-y-2.5">
        <div className="h-7 w-64 bg-slate-200 dark:bg-slate-800 rounded-md" />
        <div className="h-3.5 w-96 max-w-full bg-slate-100 dark:bg-slate-900 rounded-md" />
      </div>

      {/* 4-Column Stats Summary Grid Matrix */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-5 h-32 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-2 flex-1">
                <div className="h-3 w-20 bg-slate-100 dark:bg-slate-900 rounded-md" />
                <div className="h-7 w-16 bg-slate-100 dark:bg-slate-900 rounded-md" />
              </div>
              <div className="h-10 w-10 bg-slate-100 dark:bg-slate-900 rounded-xl flex-shrink-0" />
            </div>
            {/* Contextual internal badge line element */}
            <div className="h-4 w-24 bg-slate-100 dark:bg-slate-900 rounded-md opacity-60" />
          </div>
        ))}
      </div>

      {/* Analytics & Data Visualization Charts Section Splitting */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {[...Array(2)].map((_, index) => (
          <div
            key={index}
            className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-6 space-y-4"
          >
            <div className="h-4 w-40 bg-slate-100 dark:bg-slate-900 rounded-md" />
            {/* Standardized fixed height to mimic genuine Recharts layout boundaries safely */}
            <div className="h-[280px] bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-900/60" />
          </div>
        ))}
      </div>

      {/* Action Logs Matrix: Recent Resumes + Job Applications */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        
        {/* Left Card: Recent Resumes Data Feed */}
        <div className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-6 space-y-5">
          <div className="h-4 w-36 bg-slate-100 dark:bg-slate-900 rounded-md" />

          <div className="space-y-3">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 border border-slate-100 dark:border-slate-900 bg-slate-50/20 dark:bg-slate-900/5 rounded-xl p-4"
              >
                <div className="h-11 w-11 bg-slate-100 dark:bg-slate-900 rounded-xl flex-shrink-0" />
                <div className="flex-1 space-y-2 min-w-0">
                  <div className="h-3.5 w-1/2 bg-slate-100 dark:bg-slate-900 rounded-md" />
                  <div className="h-2.5 w-1/4 bg-slate-100 dark:bg-slate-900 rounded-md opacity-70" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card: Recent Applications Status Feed */}
        <div className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-6 space-y-5">
          <div className="h-4 w-44 bg-slate-100 dark:bg-slate-900 rounded-md" />

          <div className="space-y-3">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="flex justify-between items-center gap-4 border border-slate-100 dark:border-slate-900 bg-slate-50/20 dark:bg-slate-900/5 rounded-xl p-4"
              >
                <div className="flex-1 space-y-2 min-w-0">
                  <div className="h-3.5 w-3/5 bg-slate-100 dark:bg-slate-900 rounded-md" />
                  <div className="h-2.5 w-1/3 bg-slate-100 dark:bg-slate-900 rounded-md opacity-70" />
                </div>
                <div className="h-6 w-20 bg-slate-100 dark:bg-slate-900 rounded-full flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Context Panels: AI Architecture Usage Insights + Job Target Channels */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {[...Array(2)].map((_, index) => (
          <div
            key={index}
            className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-6 space-y-5"
          >
            <div className="h-4 w-40 bg-slate-100 dark:bg-slate-900 rounded-md" />

            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="space-y-2.5 border border-slate-100 dark:border-slate-900/60 rounded-xl p-3.5"
                >
                  {/* Varied widths simulate human-written text lines correctly */}
                  <div className={`h-3 bg-slate-100 dark:bg-slate-900 rounded-md ${i === 1 ? 'w-11/12' : i === 2 ? 'w-4/5' : 'w-full'}`} />
                  <div className={`h-2.5 bg-slate-100 dark:bg-slate-900 rounded-md opacity-60 ${i === 1 ? 'w-3/4' : 'w-5/6'}`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardSkeleton;