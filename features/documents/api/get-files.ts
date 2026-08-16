import { apiFetch } from "@/lib/api";

export async function getFiles() {
  return apiFetch("/api/file", {
    cache: "no-store",
  });
}
