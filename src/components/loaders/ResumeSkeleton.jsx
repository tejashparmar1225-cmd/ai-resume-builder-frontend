const ResumeSkeleton = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full min-w-0 animate-pulse">
      
      {/* Left Panel - Workspace Form Inputs Layout */}
      <div className="space-y-6">
        
        {/* Personal Info Requisition Node */}
        <div className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-5">
          <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded-md mb-5" />

          <div className="space-y-4">
            <div className="h-10 w-full bg-slate-100 dark:bg-slate-900 rounded-lg" />
            <div className="h-10 w-full bg-slate-100 dark:bg-slate-900 rounded-lg" />
            <div className="h-10 w-full bg-slate-100 dark:bg-slate-900 rounded-lg" />
          </div>
        </div>

        {/* Academic History Track Node */}
        <div className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-5">
          <div className="h-4 w-36 bg-slate-200 dark:bg-slate-800 rounded-md mb-5" />

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="h-10 w-full bg-slate-100 dark:bg-slate-900 rounded-lg" />
              <div className="h-10 w-full bg-slate-100 dark:bg-slate-900 rounded-lg" />
            </div>
            <div className="h-10 w-full bg-slate-100 dark:bg-slate-900 rounded-lg" />
            <div className="h-10 w-full bg-slate-100 dark:bg-slate-900 rounded-lg" />
          </div>
        </div>

        {/* Professional Experience Blocks */}
        <div className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-5">
          <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded-md mb-5" />

          <div className="space-y-4">
            <div className="border border-slate-100 dark:border-slate-900/60 rounded-xl p-4 space-y-2.5">
              <div className="h-3.5 w-1/3 bg-slate-100 dark:bg-slate-900 rounded-md" />
              <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-900/60 rounded-md" />
              <div className="h-2.5 w-5/6 bg-slate-100 dark:bg-slate-900/60 rounded-md" />
            </div>
            <div className="border border-slate-100 dark:border-slate-900/60 rounded-xl p-4 space-y-2.5">
              <div className="h-3.5 w-1/4 bg-slate-100 dark:bg-slate-900 rounded-md" />
              <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-900/60 rounded-md" />
              <div className="h-2.5 w-4/5 bg-slate-100 dark:bg-slate-900/60 rounded-md" />
            </div>
          </div>
        </div>

        {/* Core Competencies Tag Array Cluster */}
        <div className="border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm rounded-xl p-5">
          <div className="h-4 w-28 bg-slate-200 dark:bg-slate-800 rounded-md mb-5" />

          <div className="flex flex-wrap gap-2">
            {[24, 20, 16, 28, 20, 24, 14, 22].map((width, index) => (
              <div
                key={index}
                style={{ width: `${width * 4}px` }}
                className="h-7 bg-slate-100 dark:bg-slate-900 rounded-md"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Sticky Canvas Document Mock Preview */}
      <div className="lg:sticky lg:top-6 border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-md rounded-xl p-8 self-start min-h-[750px] flex flex-col justify-between">
        <div>
          {/* Header Identity Layout */}
          <div className="text-center mb-8 pb-4 border-b border-slate-100 dark:border-slate-900">
            <div className="h-6 w-52 bg-slate-200 dark:bg-slate-800 rounded-md mx-auto mb-3" />
            <div className="h-3 w-72 bg-slate-100 dark:bg-slate-900 rounded-md mx-auto mb-2" />
            <div className="h-2.5 w-48 bg-slate-100 dark:bg-slate-900 rounded-md mx-auto opacity-70" />
          </div>

          {/* Render Cascading Text Paragraph Blocks */}
          {[1, 2, 3, 4].map((item, index) => (
            <div key={index} className="mb-6 space-y-3">
              <div className="h-3.5 w-32 bg-slate-200 dark:bg-slate-800 rounded-md mb-4" />
              
              <div className="space-y-2">
                <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-900 rounded-md" />
                <div className={`h-2.5 bg-slate-100 dark:bg-slate-900 rounded-md ${index % 2 === 0 ? 'w-11/12' : 'w-5/6'}`} />
                <div className={`h-2.5 bg-slate-100 dark:bg-slate-900 rounded-md opacity-60 ${index % 2 === 0 ? 'w-4/5' : 'w-3/4'}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Ambient indicator representing print boundary baselines */}
        <div className="h-3 w-28 bg-slate-100 dark:bg-slate-900/60 rounded-md self-center mt-6 opacity-40" />
      </div>
    </div>
  );
};

export default ResumeSkeleton;