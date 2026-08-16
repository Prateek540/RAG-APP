// features/auth/api/logout.ts

import { apiFetch } from "@/lib/api";

export async function logout() {
  return apiFetch("/api/logout", {
    method: "POST",
  });
}
