import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail,
  Loader2,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import FormError from "@/components/forms/FormError";

import { forgotPasswordSchema } from "@/validations/auth.validation";
import { useForgotPassword } from "./authHooks";

const ForgotPasswordForm = () => {
  const forgotPasswordMutation = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const isPendingState =
    forgotPasswordMutation.isPending || isSubmitting;

  const onSubmit = async (values) => {
    try {
      await forgotPasswordMutation.mutateAsync({
        email: values.email,
      });
    } catch (error) {
      console.error(
        "Password reset code request failed:",
        error
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 animate-fade-in"
      noValidate
    >
      {forgotPasswordMutation.isSuccess && (
        <div className="animate-scale-in flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 text-sm text-emerald-600 dark:text-emerald-400 backdrop-blur-sm">
          <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />

          <div className="space-y-1">
            <p className="font-bold">
              Reset code sent
            </p>

            <p className="text-xs text-emerald-600/90 dark:text-emerald-400/90 leading-normal">
              A 4-digit password reset code has been sent to your email.
            </p>
          </div>
        </div>
      )}

      {forgotPasswordMutation.error && (
        <div className="animate-scale-in">
          <FormError>
            {forgotPasswordMutation.error?.response?.data?.message ||
              forgotPasswordMutation.error?.message ||
              "Failed to send reset code. Please check your email address."}
          </FormError>
        </div>
      )}

      <div className="space-y-3.5">
        <InputField
          label="Registered Email Address"
          type="email"
          placeholder="name@example.com"
          icon={Mail}
          autoComplete="email"
          disabled={isPendingState}
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <Button
        type="submit"
        className="w-full mt-2 group relative overflow-hidden transition-all duration-300 shadow-md shadow-primary/10 active:scale-[0.98]"
        disabled={isPendingState}
      >
        {isPendingState ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-current" />
            <span>Sending Reset Code...</span>
          </span>
        ) : (
          <span className="flex items-center justify-center gap-1.5">
            <span>Send Reset Code</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        )}
      </Button>

      <div className="text-center pt-2 animate-fade-in">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors group/link"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-x-1" />
          <span>Back to Login</span>
        </Link>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;