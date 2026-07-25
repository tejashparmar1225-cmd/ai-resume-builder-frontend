import { Toaster, toast } from "sonner";

/* ==========================
   TOASTER CENTRAL PROVIDER
========================== */
export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      expand={true}
      closeButton={true}
      duration={4000}
      theme="system"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: 
            "group/toast flex gap-3 w-full items-start rounded-2xl p-4 text-sm font-semibold border shadow-lg select-none " +
            "bg-white border-slate-200/80 text-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-50",
          title: "text-sm font-bold tracking-tight leading-none",
          description: "text-xs font-medium text-slate-400 dark:text-slate-500 mt-1",
          closeButton: 
            "opacity-0 group-hover/toast:opacity-100 transition-all duration-200 border cursor-pointer " +
            "bg-white text-slate-400 border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 " +
            "dark:bg-slate-950 dark:text-slate-500 dark:border-slate-800 dark:hover:bg-slate-900 dark:hover:text-slate-50",
          actionButton: 
            "rounded-xl text-xs font-bold px-3 py-1.5 transition-colors active:scale-[0.98] cursor-pointer " +
            "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700",
          cancelButton: 
            "rounded-xl text-xs font-bold px-3 py-1.5 transition-colors border active:scale-[0.98] cursor-pointer " +
            "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900 " +
            "dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-50",
          // Color variant mappings tailored to design system palette
          success: 
            "!bg-emerald-50/60 !border-emerald-200/60 !text-emerald-800 " +
            "dark:!bg-emerald-950/20 dark:!border-emerald-900/30 dark:!text-emerald-400",
          error: 
            "!bg-rose-50/60 !border-rose-200/60 !text-rose-800 " +
            "dark:!bg-rose-950/20 dark:!border-rose-900/30 dark:!text-rose-400",
          warning: 
            "!bg-amber-50/60 !border-amber-200/60 !text-amber-800 " +
            "dark:!bg-amber-950/20 dark:!border-amber-900/30 dark:!text-amber-400",
          info: 
            "!bg-blue-50/60 !border-blue-200/60 !text-blue-800 " +
            "dark:!bg-blue-950/20 dark:!border-blue-900/30 dark:!text-blue-400",
        },
      }}
    />
  );
}

/* ==========================
   IMPERATIVE UTILITY HOOKS
========================== */

export const showSuccessToast = (message, options = {}) => {
  toast.success(message, options);
};

export const showErrorToast = (message, options = {}) => {
  toast.error(message, options);
};

export const showInfoToast = (message, options = {}) => {
  toast.info(message, options);
};

export const showWarningToast = (message, options = {}) => {
  toast.warning(message, options);
};

export const showLoadingToast = (message = "Loading...") => {
  return toast.loading(message);
};

export const showPromiseToast = (
  promise,
  { loading = "Loading...", success = "Success", error = "Something went wrong" } = {}
) => {
  return toast.promise(promise, { loading, success, error });
};

export const showCustomToast = (message, options = {}) => {
  toast(message, options);
};

export const dismissToast = (toastId) => {
  toast.dismiss(toastId);
};

export default toast;