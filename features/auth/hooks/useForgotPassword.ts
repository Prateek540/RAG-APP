// features/auth/hooks/useForgotPassword.ts

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { forgotPassword } from "../api/forgot-password";

export function useForgotPassword() {
  return useMutation({
    mutationFn: forgotPassword,

    onSuccess: (data) => {
      toast.success(
        data.message ||
          "Password reset email sent"
      );
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}