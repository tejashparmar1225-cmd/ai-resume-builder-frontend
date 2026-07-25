// src/pages/ResetPasswordPage.jsx

import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Loader2,
  AlertCircle,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import InputField from "@/components/forms/InputField";
import PasswordField from "@/components/forms/PasswordField";
import FormError from "@/components/forms/FormError";

import { useResetPassword } from "@/features/auth/authHooks";

const computePasswordStrength = (password) => {
  if (!password) return null;

  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

  if (score <= 1) {
    return {
      label: "Weak",
      width: "25%",
      color: "bg-destructive",
    };
  }

  if (score <= 2) {
    return {
      label: "Medium",
      width: "50%",
      color: "bg-amber-500",
    };
  }

  if (score <= 3) {
    return {
      label: "Strong",
      width: "75%",
      color: "bg-blue-500",
    };
  }

  return {
    label: "Very Strong",
    width: "100%",
    color: "bg-emerald-500",
  };
};

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();

  const emailFromQuery = searchParams.get("email") || "";

  const resetPasswordMutation = useResetPassword();

  const [formData, setFormData] = useState({
    email: emailFromQuery,
    code: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const isLoading =
    resetPasswordMutation.isPending ||
    resetPasswordMutation.isLoading;

  const strength = useMemo(
    () => computePasswordStrength(formData.password),
    [formData.password]
  );

  const validateForm = () => {
    if (!formData.email.trim()) {
      return "Email is required.";
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      return "Please enter a valid email address.";
    }

    if (!/^[0-9]{4}$/.test(formData.code)) {
      return "Reset code must be 4 digits.";
    }

    if (!formData.password.trim()) {
      return "Password is required.";
    }

    if (formData.password.length < 8) {
      return "Password must be at least 8 characters long.";
    }

    if (!/[a-z]/.test(formData.password)) {
      return "Password must contain at least one lowercase letter.";
    }

    if (!/[A-Z]/.test(formData.password)) {
      return "Password must contain at least one uppercase letter.";
    }

    if (!/[0-9]/.test(formData.password)) {
      return "Password must contain at least one number.";
    }

    if (formData.password !== formData.confirmPassword) {
      return "Passwords do not match.";
    }

    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "code") {
      const numericCode = value.replace(/\D/g, "").slice(0, 4);

      setFormData((prev) => ({
        ...prev,
        code: numericCode,
      }));

      if (error) setError("");

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    resetPasswordMutation.mutate({
      email: formData.email.trim(),
      code: formData.code,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
    });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8 bg-background/40">
      <Card className="w-full max-w-md p-6 sm:p-8 shadow-md border-muted/80 backdrop-blur-sm bg-background/80">
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Reset Password
          </h1>

          <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
            Enter the 4-digit code sent to your email and create a new password.
          </p>
        </div>

        {error && (
          <div className="mb-5 animate-in fade-in slide-in-from-top-1 duration-200">
            <FormError>
              <div className="flex gap-2 items-center font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            </FormError>
          </div>
        )}

        {resetPasswordMutation.error && (
          <div className="mb-5 animate-in fade-in slide-in-from-top-1 duration-200">
            <FormError>
              <div className="flex gap-2 items-center font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>
                  {resetPasswordMutation.error?.response?.data?.message ||
                    resetPasswordMutation.error?.message ||
                    "Failed to reset your password."}
                </span>
              </div>
            </FormError>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            disabled={isLoading}
            icon={Mail}
          />

          <InputField
            label="Reset Code"
            name="code"
            type="text"
            inputMode="numeric"
            value={formData.code}
            onChange={handleChange}
            placeholder="Enter 4 digit code"
            disabled={isLoading}
            maxLength={4}
            icon={ShieldCheck}
          />

          <PasswordField
            label="New Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter secure password"
            disabled={isLoading}
          />

          {formData.password && strength && (
            <div className="space-y-1.5 animate-in fade-in duration-200">
              <div className="h-2 bg-muted/80 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ease-out ${strength.color}`}
                  style={{
                    width: strength.width,
                  }}
                />
              </div>

              <p className="text-xs font-semibold text-muted-foreground">
                Password Status:{" "}
                <span className="text-foreground">
                  {strength.label}
                </span>
              </p>
            </div>
          )}

          <PasswordField
            label="Confirm Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter password"
            disabled={isLoading}
          />

          <Button
            type="submit"
            className="w-full font-medium"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin stroke-[2.5]" />
                Resetting Password...
              </>
            ) : (
              "Reset Password"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Back to{" "}
          <Link
            to="/login"
            className="text-primary font-semibold hover:underline hover:text-primary/90 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ResetPasswordPage;