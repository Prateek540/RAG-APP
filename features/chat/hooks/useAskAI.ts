import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { askAI } from "../api/ask-ai";

export function useAskAI() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: askAI,

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [
          "conversations",
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          "conversation",
          data.conversationId,
        ],
      });
    },
  });
}
