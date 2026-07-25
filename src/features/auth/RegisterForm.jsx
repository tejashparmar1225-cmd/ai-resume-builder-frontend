//frontend/src/features/auth/RegisterForm.jsx

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Phone, Loader2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import PasswordField from "@/components/forms/PasswordField";
import FormError from "@/components/forms/FormError";

import { registerSchema } from "@/validations/auth.validation";
import { useRegister } from "./authHooks";

const RegisterForm = () => {
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Combined tracking for network request state or form assembly cycles
  const isPendingState = registerMutation.isPending || isSubmitting;

  const onSubmit = async (values) => {
    try {
      await registerMutation.mutateAsync({
        name: values.fullName,
        fullName: values.fullName,
        email: values.email,
        phoneNumber: values.phoneNumber,
        password: values.password,
        confirmPassword: values.confirmPassword,
      });
    } catch (error) {
      // Handled cleanly by mutation state monitoring below
      console.error("Registration error pipeline event:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 animate-fade-in"
      noValidate
    >
      {/* Premium Integrated Error Notification Panel */}
      {registerMutation.error && (
        <div className="animate-scale-in">
          <FormError>
            {registerMutation.error?.response?.data?.message ||
              registerMutation.error?.message ||
              "Registration encountered an unexpected issue. Please try again."} 
          </FormError>
        </div>
      )}

      {/* Form Input Matrix */}
      <div className="space-y-3.5">
        <InputField
          label="Full Name"
          placeholder="John Doe"
          icon={User}
          autoComplete="name"
          disabled={isPendingState}
          error={errors.fullName?.message}
          {...register("fullName")}
        />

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

        <InputField
          label="Phone Number"
          type="tel"
          placeholder="+91 9876543210"
          icon={Phone}
          autoComplete="tel"
          disabled={isPendingState}
          error={errors.phoneNumber?.message}
          {...register("phoneNumber")}
        />

        <PasswordField
          label="Password"
          placeholder="Create a strong password"
          autoComplete="new-password"
          disabled={isPendingState}
          error={errors.password?.message}
          {...register("password")}
        />

        <PasswordField
          label="Confirm Password"
          placeholder="Verify your password"
          autoComplete="new-password"
          disabled={isPendingState}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
      </div>

      {/* Compliance / Legal Guardrail Context */}
      <p className="text-xs text-muted-foreground/90 leading-normal text-balance px-1">
        By creating an account, you agree to our{" "}
        <Link
          to="/terms"
          className="font-semibold text-primary underline-offset-4 hover:underline transition-colors"
        >
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link
          to="/privacy"
          className="font-semibold text-primary underline-offset-4 hover:underline transition-colors"
        >
          Privacy Policy
        </Link>
        .
      </p>

      {/* Dynamic Operational Action Control Trigger */}
      <Button
        type="submit"
        className="w-full mt-2 group relative overflow-hidden transition-all duration-300 shadow-md shadow-primary/10 active:scale-[0.98]"
        disabled={isPendingState}
      >
        {isPendingState ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-current" />
            <span>Sending verification code...</span>
          </span>
        ) : (
          <span className="flex items-center justify-center gap-1.5">
            <span>Create Account</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        )}
      </Button>
    </form>
  );
};

export default RegisterForm;