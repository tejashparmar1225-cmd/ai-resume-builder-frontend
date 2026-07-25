// src/pages/NotFoundPage.jsx

import { useNavigate, Link } from "react-router-dom";
import { AlertTriangle, Home, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-4">
      {/* Structural background accent blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-yellow-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <Card className="w-full max-w-2xl p-10 text-center shadow-md border-muted/80 bg-background/80 backdrop-blur-sm">
        {/* Warning Icon Badge */}
        <div className="flex justify-center mb-6">
          <div className="p-5 rounded-full bg-yellow-500/10 animate-pulse">
            <AlertTriangle className="h-12 w-12 text-yellow-500" />
          </div>
        </div>

        {/* Hero Error Code */}
        <h1 className="text-7xl font-extrabold tracking-tight bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="text-2xl font-semibold mt-2 tracking-tight">
          Page Not Found
        </h2>

        <p className="text-muted-foreground mt-4 max-w-md mx-auto text-sm leading-relaxed">
          The page you are looking for does not exist, may have been moved, or the URL might be incorrect.
        </p>

        {/* Primary Operational Action Routes */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Button asChild>
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>

          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>

        
      </Card>
    </div>
  );
};

export default NotFoundPage;