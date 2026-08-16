import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { deleteFile } from "../api/delete-file";

export function useDeleteFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFile,

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["files"] });

      toast.success(
        data.message || "File deleted successfully"
      );
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
