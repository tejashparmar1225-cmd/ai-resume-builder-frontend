// src/pages/ForgotPasswordPage.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Loader2 } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import InputField from "@/components/forms/InputField";
import FormError from "@/components/forms/FormError";

import { useForgotPassword } from "@/features/auth/authHooks";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const forgotPasswordMutation = useForgotPassword();

  const isLoading =
    forgotPasswordMutation.isPending ||
    forgotPasswordMutation.isLoading;

  const validateEmail = () => {
    if (!email.trim()) {
      return "Email is required.";
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      return "Please enter a valid email address.";
    }

    return "";
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateEmail();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    forgotPasswordMutation.mutate({
      email: email.trim(),
    });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            Forgot Password
          </h1>

          <p className="text-muted-foreground mt-2">
            Enter your email and we'll send you a 4-digit password reset code.
          </p>
        </div>

        {error && <FormError>{error}</FormError>}

        {forgotPasswordMutation.error && (
          <FormError>
            {forgotPasswordMutation.error?.response?.data?.message ||
              forgotPasswordMutation.error?.message ||
              "Failed to send reset code."}
          </FormError>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={handleEmailChange}
            disabled={isLoading}
            icon={Mail}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending Code...
              </>
            ) : (
              "Send Reset Code"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          Remember your password?{" "}
          <Link
            to="/login"
            className="text-primary font-medium hover:underline transition-colors"
          >
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ForgotPasswordPage;