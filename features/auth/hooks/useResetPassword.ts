// features/auth/hooks/useResetPassword.ts

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { resetPassword } from "../api/reset-password";

export function useResetPassword() {
  return useMutation({
    mutationFn: resetPassword,

    onSuccess: (data) => {
      toast.success(
        data.message ||
          "Password updated successfully"
      );
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}