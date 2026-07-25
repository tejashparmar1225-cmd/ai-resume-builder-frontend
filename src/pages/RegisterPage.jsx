// src/pages/RegisterPage.jsx

import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import RegisterForm from "@/features/auth/RegisterForm";

const RegisterPage = () => {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8 bg-background/40">
      <Card className="w-full max-w-md p-6 sm:p-8 shadow-md border-muted/80 backdrop-blur-sm bg-background/80">
        {/* Registration Header Segment */}
        <div className="mb-8 text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Create Account
          </h1>
          <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
            Start building ATS-friendly resumes with tailored AI assistance.
          </p>
        </div>

        {/* Input Interactive Form Block */}
        <RegisterForm />

        {/* Alternate Navigation Router Link */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-primary hover:underline hover:text-primary/90 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default RegisterPage;