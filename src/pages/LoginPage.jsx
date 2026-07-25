// src/pages/LoginPage.jsx

import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";
import LoginForm from "@/features/auth/LoginForm";

const LoginPage = () => {
  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center px-4">
      {/* Visual background gradient glow aligning with the landing page design */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Back to Home Navigation Link */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to home
        </Link>
      </div>

      <div className="w-full max-w-md space-y-6">
        {/* Optional Miniature Brand Identifier */}
        <div className="flex justify-center items-center gap-2 text-primary font-bold tracking-tight text-lg sm:hidden">
          <Sparkles className="h-5 w-5 fill-primary/10" />
          <span>AI Career Portal</span>
        </div>

        <Card className="w-full p-8 shadow-md border-muted/60 bg-background/80 backdrop-blur-sm">
          {/* Header Typography Block */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              Sign in to manage your resumes, applications, and performance insights.
            </p>
          </div>

          {/* Self-contained Form Engine */}
          <LoginForm />

          {/* Registration Redirection Footer */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="font-medium text-primary hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
            >
              Create Account
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;