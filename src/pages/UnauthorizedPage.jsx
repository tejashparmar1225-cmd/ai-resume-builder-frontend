// src/pages/UnauthorizedPage.jsx

import { useNavigate } from "react-router-dom";
import {
  ShieldAlert,
  ArrowLeft,
  LayoutDashboard,
  LogIn,
  AlertCircle,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageLoader from "@/components/loaders/PageLoader";
import useAuthStore from "@/store/authStore";

const UnauthorizedPage = () => {
  const navigate = useNavigate();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  const isLoggedIn = isAuthenticated && Boolean(accessToken);

  if (!hasHydrated) {
    return <PageLoader />;
  }

  const reasons = [
    "Your account role does not possess permissions for this resource.",
    "Your security session token has expired or altered.",
    "This target page requires a higher premium tier level assignment.",
    "You attempted to access an admin-exclusive root configuration segment.",
  ];

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-8 animate-in fade-in zoom-in-95 duration-200">
      <Card className="w-full max-w-2xl p-6 sm:p-10 text-center bg-card border-muted/80 shadow-lg relative overflow-hidden">
        {/* Subtle decorative security grid background line accent */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-destructive" />

        {/* Warning Badge Icon Portal */}
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-destructive/10 p-5 dark:bg-destructive/20 animate-pulse">
            <ShieldAlert className="h-12 w-12 text-destructive shrink-0" />
          </div>
        </div>

        {/* Identity & Error Typography Layout */}
        <div className="space-y-2">
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-foreground font-mono">
            403
          </h1>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Access Unauthorized
          </h2>
          <p className="mx-auto max-w-md text-sm text-muted-foreground leading-relaxed pt-1">
            You do not have permission to view this resource. This may be caused by restricted role profiles or unauthenticated routing targets.
          </p>
        </div>

        {/* Interactive Strategy Action Panel */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-3 max-w-sm mx-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(-1)}
            className="w-full h-10 text-xs font-semibold shadow-sm tracking-wide"
          >
            <ArrowLeft className="mr-2 h-3.5 w-3.5" />
            Go Back
          </Button>

          {isLoggedIn ? (
            <Button 
              size="sm"
              onClick={() => navigate("/dashboard")}
              className="w-full h-10 text-xs font-semibold shadow-sm tracking-wide"
            >
              <LayoutDashboard className="mr-2 h-3.5 w-3.5" />
              Dashboard
            </Button>
          ) : (
            <Button 
              size="sm"
              onClick={() => navigate("/login")}
              className="w-full h-10 text-xs font-semibold shadow-sm tracking-wide"
            >
              <LogIn className="mr-2 h-3.5 w-3.5" />
              Sign In
            </Button>
          )}
        </div>

        {/* Error Context Reason Log Segment */}
        <div className="mt-10 border-t border-muted/60 pt-6 text-left max-w-md mx-auto">
          <h3 className="font-bold text-xs text-foreground tracking-wider uppercase flex items-center gap-2">
            <AlertCircle className="h-3.5 w-3.5 text-muted-foreground" />
            Common Troubleshooting Reasons
          </h3>

          <ul className="mt-4 space-y-2.5">
            {reasons.map((reason, index) => (
              <li key={index} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                <span className="text-destructive font-bold select-none mt-0.5">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default UnauthorizedPage;