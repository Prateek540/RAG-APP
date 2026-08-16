import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { processFile } from "../api/process-file";

export function useProcessFile() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: processFile,

    onSuccess: (data) => {
      toast.success(
        data.message ||
          "File processed successfully"
      );

      queryClient.invalidateQueries({
        queryKey: ["files"],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
