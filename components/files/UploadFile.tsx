'use client';
import React, { useRef } from "react";
import { useUploadFile } from "@/features/documents/hooks/useUploadFile";

const UploadFile = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const { mutate, isPending } = useUploadFile();

  const handleButtonClick = () => {
    inputRef.current?.click();
  };


  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    mutate({ file });

    // Allow selecting the same file again
    event.target.value = "";
  };

  return (
    <div className="w-full">
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        onClick={handleButtonClick}
        disabled={isPending}
        className="mt-6 w-full rounded-2xl bg-linear-to-r from-violet-600 to-cyan-500 px-5 py-3 font-medium transition hover:opacity-90 disabled:opacity-50"
      >
        {isPending ? "Uploading..." : "Upload File"}
      </button>
    </div>
  );
};

export default UploadFile;
