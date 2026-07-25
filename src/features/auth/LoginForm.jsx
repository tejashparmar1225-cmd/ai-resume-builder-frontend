import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, Loader2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import PasswordField from "@/components/forms/PasswordField";
import FormError from "@/components/forms/FormError";

import { loginSchema } from "@/validations/auth.validation";
import { useLogin } from "./authHooks";

const LoginForm = () => {
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  // Consolidated submission blocker for mutations and framework-level form processing
  const isPendingState = loginMutation.isPending || isSubmitting;

  const onSubmit = async (values) => {
    try {
      await loginMutation.mutateAsync(values);
    } catch (error) {
      // Handled cleanly by the mutation state configuration below
      console.error("Authentication pipeline catch event:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 animate-fade-in"
      noValidate
    >
      {/* Animated Error Banner Panel */}
      {loginMutation.error && (
        <div className="animate-scale-in">
          <FormError>
            {loginMutation.error.message || "Invalid email or password. Please verify credentials."}
          </FormError>
        </div>
      )}

      {/* Input Form Fields Layer */}
      <div className="space-y-3.5">
        <InputField
          label="Email Address"
          type="email"
          placeholder="name@example.com"
          icon={Mail}
          autoComplete="email"
          disabled={isPendingState}
          error={errors.email?.message}
          {...register("email")}
        />

        <PasswordField
          label="Password"
          placeholder="Enter your security password"
          icon={Lock}
          showStrength={false}
          autoComplete="current-password"
          disabled={isPendingState}
          error={errors.password?.message}
          {...register("password")}
        />
      </div>

      {/* Utility Action Container Block */}
      <div className="flex items-center justify-between text-sm px-0.5">
        <label className="flex items-center gap-2 select-none cursor-pointer group text-muted-foreground hover:text-foreground transition-colors">
          <input
            type="checkbox"
            disabled={isPendingState}
            className="h-4 w-4 rounded border-muted/40 text-primary focus:ring-primary/30 transition-all cursor-pointer disabled:opacity-50"
            {...register("rememberMe")}
          />
          <span className="text-xs font-medium">Remember me</span>
        </label>

        <Link
          to="/forgot-password"
          className="text-xs font-semibold text-primary underline-offset-4 hover:underline transition-colors"
        >
          Forgot password?
        </Link>
      </div>

      {/* Primary Action Button Submission Trigger */}
      <Button
        type="submit"
        className="w-full mt-2 group relative overflow-hidden transition-all duration-300 shadow-md shadow-primary/10 active:scale-[0.98]"
        disabled={isPendingState}
      >
        {isPendingState ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-current" />
            <span>Verifying Credentials...</span>
          </span>
        ) : (
          <span className="flex items-center justify-center gap-1.5">
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        )}
      </Button>
    </form>
  );
};

export default LoginForm;