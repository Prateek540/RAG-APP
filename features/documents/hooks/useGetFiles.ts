import { useQuery } from "@tanstack/react-query";

import { getFiles } from "../api/get-files";

export function useGetFiles() {
  return useQuery({
    queryKey: ["files"],
    queryFn: getFiles,
  });
}
