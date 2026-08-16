// features/auth/api/login.ts

import { LoginPayload } from "@/utils/types";
import { apiFetch } from "@/lib/api";

export async function login(
  payload: LoginPayload
) {
  return apiFetch("/api/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
