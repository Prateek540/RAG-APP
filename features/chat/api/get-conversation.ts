import { apiFetch } from "@/lib/api";
import { ConversationDetails } from "@/utils/types";

export async function getConversation(
  conversationId: string
): Promise<ConversationDetails> {
  return apiFetch(
    `/api/conversations/${conversationId}`,
    {
      cache: "no-store",
    }
  );
}
