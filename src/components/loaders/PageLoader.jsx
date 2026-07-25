import { Loader2 } from "lucide-react";

const PageLoader = ({
  message = "Loading...",
  fullScreen = true,
}) => {
  return (
    <div
      className={`
        flex
        flex-col
        items-center
        justify-center
        gap-3.5
        transition-all
        duration-300
        ${
          fullScreen
            ? "fixed inset-0 z-50 min-h-screen w-screen bg-slate-50/70 dark:bg-slate-950/70 backdrop-blur-md"
            : "w-full h-full min-h-[320px] bg-transparent"
        }
      `}
    >
      {/* Loader */}
      <div className="relative flex items-center justify-center">
        <div className="absolute h-8 w-8 rounded-full bg-primary/20 blur-xl animate-pulse dark:bg-primary/30" />

        <Loader2
          className="
            relative
            z-10
            h-9
            w-9
            animate-spin
            text-primary
            stroke-[2.5]
          "
        />
      </div>

      {/* Loading message */}
      <p
        className="
          max-w-xs
          select-none
          px-4
          text-center
          text-[10px]
          font-bold
          uppercase
          tracking-widest
          text-slate-400
          animate-pulse
          dark:text-slate-500
        "
      >
        {message}
      </p>
    </div>
  );
};

export default PageLoader;