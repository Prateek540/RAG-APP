import { apiFetch } from "@/lib/api";

export async function renameConversation(
  id: string,
  title: string
) {
  return apiFetch(
    `/api/conversations/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        title,
      }),
    }
  );
}
