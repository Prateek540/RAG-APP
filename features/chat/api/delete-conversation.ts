import { apiFetch } from "@/lib/api";

export async function deleteConversation(
  id: string
) {
  return apiFetch(
    `/api/conversations/${id}`,
    {
      method: "DELETE",
    }
  );
}
