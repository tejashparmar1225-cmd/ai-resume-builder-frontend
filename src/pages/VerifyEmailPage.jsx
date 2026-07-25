// src/pages/VerifyEmailPage.jsx

import { useState } from "react";
import {
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  MailCheck,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  Mail,
  LockKeyhole,
} from "lucide-react";

import {
  useVerifyEmail,
  useResendVerificationCode,
} from "@/features/auth/authHooks";

import { Button } from "@/components/ui/button";
import FormError from "@/components/forms/FormError";

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();

  const emailFromQuery = searchParams.get("email") || "";

  const [email, setEmail] = useState(emailFromQuery);
  const [code, setCode] = useState("");
  const [localError, setLocalError] = useState("");

  const verifyEmailMutation = useVerifyEmail();
  const resendCodeMutation = useResendVerificationCode();

  const isVerifying =
    verifyEmailMutation.isPending ||
    verifyEmailMutation.isLoading;

  const isResending =
    resendCodeMutation.isPending ||
    resendCodeMutation.isLoading;

  const handleCodeChange = (event) => {
    const value = event.target.value
      .replace(/\D/g, "")
      .slice(0, 4);

    setCode(value);

    if (localError) {
      setLocalError("");
    }
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);

    if (localError) {
      setLocalError("");
    }
  };

  const handleVerifyEmail = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setLocalError("Email address is required.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setLocalError("Please enter a valid email address.");
      return;
    }

    if (code.length !== 4) {
      setLocalError("Please enter the 4-digit verification code.");
      return;
    }

    setLocalError("");

    verifyEmailMutation.mutate({
      email: email.trim(),
      code,
    });
  };

  const handleResendCode = () => {
    if (!email.trim()) {
      setLocalError("Please enter your email before requesting a new code.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setLocalError("Please enter a valid email address.");
      return;
    }

    setLocalError("");

    resendCodeMutation.mutate({
      email: email.trim(),
    });
  };

  const mutationError =
    verifyEmailMutation.error ||
    resendCodeMutation.error;

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/30">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-8 ring-blue-50/60 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-950/20">
              <MailCheck className="h-8 w-8" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              Verify your email
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Enter the 4-digit verification code sent to your email address.
            </p>
          </div>

          {localError && (
            <div className="mb-4">
              <FormError>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{localError}</span>
                </div>
              </FormError>
            </div>
          )}

          {mutationError && (
            <div className="mb-4">
              <FormError>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>
                    {mutationError?.response?.data?.message ||
                      mutationError?.message ||
                      "Verification failed. Please try again."}
                  </span>
                </div>
              </FormError>
            </div>
          )}

          <form
            onSubmit={handleVerifyEmail}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="name@example.com"
                  disabled={isVerifying}
                  className="
                    w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition
                    placeholder:text-slate-400
                    focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10
                    disabled:cursor-not-allowed disabled:opacity-60

                    dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100
                    dark:placeholder:text-slate-500
                    dark:focus:border-blue-500 dark:focus:ring-blue-500/20
                  "
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="code"
                className="text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                Verification Code
              </label>

              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />

                <input
                  id="code"
                  type="text"
                  inputMode="numeric"
                  value={code}
                  onChange={handleCodeChange}
                  placeholder="0000"
                  maxLength={4}
                  disabled={isVerifying}
                  className="
                    w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-center text-2xl font-bold tracking-[0.55em] text-slate-950 outline-none transition
                    placeholder:text-slate-300
                    focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10
                    disabled:cursor-not-allowed disabled:opacity-60

                    dark:border-slate-800 dark:bg-slate-900 dark:text-slate-50
                    dark:placeholder:text-slate-600
                    dark:focus:border-blue-500 dark:focus:ring-blue-500/20
                  "
                />
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                This code expires in 10 minutes.
              </p>
            </div>

            <Button
              type="submit"
              disabled={
                isVerifying ||
                !email.trim() ||
                code.length !== 4
              }
              className="w-full"
            >
              {isVerifying ? (
                "Verifying..."
              ) : (
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  Verify Email
                </span>
              )}
            </Button>
          </form>

          <Button
            type="button"
            variant="outline"
            disabled={isResending || isVerifying || !email.trim()}
            onClick={handleResendCode}
            className="mt-4 w-full"
          >
            {isResending ? (
              "Sending..."
            ) : (
              <span className="inline-flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Resend Code
              </span>
            )}
          </Button>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Already verified?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600 underline-offset-4 transition hover:underline dark:text-blue-400"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;