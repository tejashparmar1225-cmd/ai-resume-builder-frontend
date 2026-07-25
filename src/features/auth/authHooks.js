// src/features/auth/authHooks.js

import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate ,useLocation} from "react-router-dom";

import authService from "@/services/auth.service";
import useAuthStore from "@/store/authStore";
import { useResumeStore } from "@/store/resumeStore";

import { showSuccessToast, showErrorToast } from "@/components/ui/toast";

const getErrorMessage = (error, fallbackMessage) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallbackMessage
  );
};

/* ==========================
   LOGIN
========================== */
/*
export const useLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const login = useAuthStore((state) => state.login);

  const from = location.state?.from?.pathname || "/dashboard";

  return useMutation({
    mutationFn: login,

    onSuccess: () => {
      showSuccessToast("Login successful");
      //navigate("/dashboard");
      navigate(from, { replace: true });
    },

    onError: (error) => {
      showErrorToast(getErrorMessage(error, "Login failed"));
    },
  });
}; */

export const useLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: login,

    onSuccess: (data) => {

      useResumeStore.getState().resetResumeStore();
      
      showSuccessToast("Login successful");

      const user =
        data?.data?.user ||
        data?.user ||
        useAuthStore.getState()?.user;

      const from = location.state?.from?.pathname;

      const defaultRedirect =
        user?.role === "admin"
          ? "/admin"
          : "/dashboard";

      const redirectPath =
        from && from !== "/login" && from !== "/auth/login"
          ? from
          : defaultRedirect;

      navigate(redirectPath, {
        replace: true,
      });
    },

    onError: (error) => {
      showErrorToast(getErrorMessage(error, "Login failed"));
    },
  });
};

/* ==========================
   REGISTER
========================== */
/*
export const useRegister = () => {
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);

  return useMutation({
    mutationFn: register,

    onSuccess: (data) => {
      showSuccessToast("Account created successfully");

      const accessToken = data?.accessToken || data?.token;

      if (accessToken) {
        //navigate("/dashboard");
        navigate("/dashboard", { replace: true });
      } else {
        //navigate("/login");
        navigate("/login", { replace: true });  
      }
    },

    onError: (error) => {
      showErrorToast(getErrorMessage(error, "Registration failed"));
    },
  });
}; */


export const useRegister = () => {
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);

  return useMutation({
    mutationFn: register,

    onSuccess: (data) => {
      const email =
        data?.email ||
        data?.data?.email;

      showSuccessToast(
        "Account created. Verification code sent to your email."
      );

      navigate(
        `/auth/verify-email?email=${encodeURIComponent(email || "")}`,
        {
          replace: true,
        }
      );
    },

    onError: (error) => {
      showErrorToast(
        getErrorMessage(error, "Registration failed")
      );
    },
  });
};


/* ==========================
   VERIFY EMAIL CODE
========================== */

export const useVerifyEmail = () => {
  const navigate = useNavigate();
  const verifyEmail = useAuthStore((state) => state.verifyEmail);

  return useMutation({
    mutationFn: verifyEmail,

    onSuccess: (data) => {
      showSuccessToast("Email verified successfully");

      const user =
        data?.user ||
        data?.data?.user ||
        useAuthStore.getState()?.user;

      const redirectPath =
        user?.role === "admin"
          ? "/admin"
          : "/dashboard";

      navigate(redirectPath, {
        replace: true,
      });
    },

    onError: (error) => {
      showErrorToast(
        getErrorMessage(error, "Email verification failed")
      );
    },
  });
};


/* ==========================
   RESEND VERIFICATION CODE
========================== */

export const useResendVerificationCode = () => {
  const resendVerificationCode = useAuthStore(
    (state) => state.resendVerificationCode
  );

  return useMutation({
    mutationFn: resendVerificationCode,

    onSuccess: () => {
      showSuccessToast("Verification code sent again");
    },

    onError: (error) => {
      showErrorToast(
        getErrorMessage(
          error,
          "Failed to resend verification code"
        )
      );
    },
  });
};


/* ==========================
   LOGOUT
========================== */

export const useLogout = () => {
  
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: logout,

    onSuccess: () => {

      useResumeStore.getState().resetResumeStore();

      showSuccessToast("Logged out successfully");
      //navigate("/login");
      navigate("/login", { replace: true });
    },

    onError: () => {

      useResumeStore.getState().resetResumeStore();
      //navigate("/login");
      navigate("/login", { replace: true });
    },
  });
};

/* ==========================
   CURRENT USER
========================== */

export const useCurrentUser = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);

  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: fetchCurrentUser,
    enabled: hasHydrated && Boolean(accessToken),
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
};

/* ==========================
   FORGOT PASSWORD
========================== */

export const useForgotPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authService.forgotPassword,

    onSuccess: (data, variables) => {
      const email =
        variables?.email ||
        data?.email ||
        data?.data?.email;

      showSuccessToast(
        "Password reset code sent to your email"
      );

      navigate(
        `/reset-password?email=${encodeURIComponent(email || "")}`,
        {
          replace: true,
        }
      );
    },

    onError: (error) => {
      showErrorToast(
        getErrorMessage(
          error,
          "Failed to send reset code"
        )
      );
    },
  });
};


/* ==========================
   RESET PASSWORD
========================== */

export const useResetPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authService.resetPassword,

    onSuccess: () => {
      showSuccessToast(
        "Password reset successfully. Please login with your new password."
      );

      navigate("/login", {
        replace: true,
      });
    },

    onError: (error) => {
      showErrorToast(
        getErrorMessage(error, "Password reset failed")
      );
    },
  });
};

/* ==========================
   CHANGE PASSWORD
========================== */

export const useChangePassword = () => {
  return useMutation({
    mutationFn: authService.changePassword,

    onSuccess: () => {
      showSuccessToast("Password changed successfully");
    },

    onError: (error) => {
      showErrorToast(getErrorMessage(error, "Failed to change password"));
    },
  });
};