import { apiFetch } from "@/lib/api";

export async function processFile(
  fileId: string
) {
  return apiFetch(
    `/api/file/${fileId}/process`,
    {
      method: "POST",
    }
  );
}
