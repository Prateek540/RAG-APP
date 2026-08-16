// features/auth/api/forgot-password.ts

import { apiFetch } from "@/lib/api";

export async function forgotPassword(
  email: string
) {
  return apiFetch("/api/forgot-password", {
    method: "POST",
    body: JSON.stringify({
      email,
    }),
  });
}
