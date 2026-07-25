const CardSkeleton = ({ className = "" }) => {
  return (
    <div
      className={`
        rounded-xl
        border
        border-slate-200/60
        dark:border-slate-800/60
        bg-white
        dark:bg-slate-950
        p-5
        shadow-sm
        animate-pulse
        flex
        flex-col
        justify-between
        ${className}
      `}
    >
      <div>
        {/* Header Block Section */}
        <div className="flex items-center gap-3 mb-5">
          {/* Modernized block profile/icon marker placeholder */}
          <div className="h-11 w-11 rounded-xl bg-slate-100 dark:bg-slate-900 flex-shrink-0" />

          <div className="flex-1 min-w-0 space-y-2">
            <div className="h-3.5 w-32 bg-slate-100 dark:bg-slate-900 rounded-md" />
            <div className="h-2.5 w-20 bg-slate-100 dark:bg-slate-900 rounded-md opacity-70" />
          </div>
        </div>

        {/* Content Paragraph Block Matrix */}
        <div className="space-y-2.5">
          <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-900 rounded-md" />
          <div className="h-2.5 w-11/12 bg-slate-100 dark:bg-slate-900 rounded-md" />
          <div className="h-2.5 w-4/6 bg-slate-100 dark:bg-slate-900 rounded-md" />
        </div>
      </div>

      {/* Action Element/Footer Controls Matrix */}
      <div className="flex items-center gap-2 mt-6 pt-1">
        <div className="h-7 w-20 bg-slate-100 dark:bg-slate-900 rounded-lg" />
        <div className="h-7 w-16 bg-slate-100 dark:bg-slate-900 rounded-lg opacity-60" />
      </div>
    </div>
  );
};

export default CardSkeleton;