// features/auth/api/signup.ts

import { FileUploadPayload } from "@/utils/types";


export async function uploadFile(payload: FileUploadPayload) {
  const formData = new FormData();
  formData.append("file", payload.file);
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/file`,
    {
      method: "POST",
      credentials: "include",
      body: formData,
    }
  );

  const rawBody = await response.text();
  let data: { message?: string } | null = null;

  try {
    data = rawBody ? JSON.parse(rawBody) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message || rawBody || "File upload failed"
    );
  }

  return data;
}
