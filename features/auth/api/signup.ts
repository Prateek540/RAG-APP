// features/auth/api/signup.ts

import { SignupPayload } from "@/utils/types";
import { apiFetch } from "@/lib/api";

export async function signup(
  payload: SignupPayload
) {
  return apiFetch("/api/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
