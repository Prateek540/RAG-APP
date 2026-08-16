// features/chat/api/get-conversations.ts

import { apiFetch } from "@/lib/api";
import { Conversation } from "@/utils/types";

export async function getConversations(): Promise<
  Conversation[]
> {
  return apiFetch("/api/conversations", {
    cache: "no-store",
  });
}
