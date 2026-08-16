// features/auth/api/reset-password.ts

import { apiFetch } from "@/lib/api";

export async function resetPassword(payload: {
  token: string;
  password: string;
}) {
  return apiFetch("/api/reset-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
