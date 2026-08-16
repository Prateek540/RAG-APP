import { useMutation, useQueryClient } from "@tanstack/react-query";
import { renameConversation } from "../api/rename-conversation";

export function useRenameConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) =>
      renameConversation(id, title),

    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["conversations"],
      });
    },
  });
}
