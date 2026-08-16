// features/chat/api/ask-ai.ts
import { apiFetch } from "@/lib/api";
import {
  AskAIRequest,
  AskAIResponse,
} from "@/utils/types";

export async function askAI(
  body: AskAIRequest
): Promise<AskAIResponse> {
  return apiFetch("/api/ask-ai", {
    method: "POST",
    body: JSON.stringify(body),
  });
}
