import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteConversation } from "../api/delete-conversation";

export function useDeleteConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteConversation,

    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["conversations"],
      });
    },
  });
}
