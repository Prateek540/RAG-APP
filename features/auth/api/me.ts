// features/auth/api/me.ts

import { apiFetch } from "@/lib/api";

export const getCurrentUser = () =>
  apiFetch("/api/me");