import { apiFetch } from "@/lib/api";

export async function deleteFile(fileId: string) {
  return apiFetch(`/api/file/${fileId}`, {
    method: "DELETE",
    cache: "no-store",
  });
}
