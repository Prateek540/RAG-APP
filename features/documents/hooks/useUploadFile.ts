// features/documents/hooks/useUploadFile.ts

import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { uploadFile } from "../api/upload-file";

export function useUploadFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadFile,

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["files"] });

      toast.success(
        data.message ||
          "File uploaded successfully"
      );
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
