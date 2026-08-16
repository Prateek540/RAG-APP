"use client";

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
} from "@headlessui/react";
import {
  CheckCircle2,
  FileText,
  Loader2,
  Play,
  RefreshCw,
  Trash2,
  XCircle,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { Fragment, useState } from "react";

import { useGetFiles } from "@/features/documents/hooks/useGetFiles";
import { useDeleteFile } from "@/features/documents/hooks/useDeleteFile";
import { useProcessFile } from "@/features/documents/hooks/useProcessFile";

type FileStatus =
  | "uploaded"
  | "processing"
  | "processed"
  | "failed";

type FileItem = {
  id: string;
  originalName: string;
  createdAt: string;
  status: FileStatus;
  processingError?: string | null;
};

const UploadedFiles = () => {
  const queryClient = useQueryClient();

  const [deleteTarget, setDeleteTarget] =
    useState<FileItem | null>(null);

  // Track exactly which file we started processing
  const [processingFileId, setProcessingFileId] =
    useState<string | null>(null);

  const { data, isLoading, isError, error } =
    useGetFiles();

  const {
    mutate: deleteFile,
    isPending: isDeleting,
  } = useDeleteFile();

  const { mutate: processFile } =
    useProcessFile();

  const files: FileItem[] =
    data?.files || data || [];

  const isAnyFileProcessing =
    processingFileId !== null;

  const handleDelete = (file: FileItem) => {
    setDeleteTarget(file);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    deleteFile(deleteTarget.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["files"],
        });

        setDeleteTarget(null);
      },
    });
  };

  const handleProcess = (file: FileItem) => {
    // Prevent starting another file
    if (processingFileId !== null) {
      return;
    }

    setProcessingFileId(file.id);

    processFile(file.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["files"],
        });
      },

      onSettled: () => {
        setProcessingFileId(null);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-6 text-sm text-zinc-400">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading files...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-center text-xs text-red-300">
        {error instanceof Error
          ? error.message
          : "Failed to load files"}
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/10 p-6 text-center">
        <FileText className="mx-auto mb-3 h-7 w-7 text-zinc-500" />

        <p className="text-xs text-zinc-400">
          No documents uploaded yet
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {files.map((file) => {
        const isThisFileProcessing =
          processingFileId === file.id;

        const disableActions =
          isAnyFileProcessing || isDeleting;

        return (
          <div
            key={file.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-3"
          >
            <div className="flex items-start gap-3">
              {/* File Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                <FileText className="h-5 w-5 text-violet-300" />
              </div>

              {/* File Information */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  {file.originalName}
                </p>

                <p className="mt-1 text-[11px] text-zinc-400">
                  {new Date(
                    file.createdAt
                  ).toLocaleDateString()}
                </p>

                {/* Status */}
                <div className="mt-2">
                  {file.status === "uploaded" && (
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                      Uploaded
                    </div>
                  )}

                  {file.status === "processing" && (
                    <div className="flex items-center gap-1.5 text-[11px] text-yellow-400">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Processing document...
                    </div>
                  )}

                  {file.status === "processed" && (
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Ready for Q&A
                    </div>
                  )}

                  {file.status === "failed" && (
                    <div className="mt-1">
                      <div className="flex items-center gap-1.5 text-[11px] text-red-400">
                        <XCircle className="h-3.5 w-3.5" />
                        Processing failed
                      </div>

                      {file.processingError && (
                        <p
                          className="mt-1 line-clamp-2 text-[10px] text-red-300/70"
                          title={file.processingError}
                        >
                          {file.processingError}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => handleDelete(file)}
                disabled={disableActions}
                className="shrink-0 rounded-xl border border-red-500/20 p-2 text-red-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
                title={
                  isAnyFileProcessing
                    ? "File processing in progress"
                    : "Delete file"
                }
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            {/* Process / Retry */}
            {(file.status === "uploaded" ||
              file.status === "failed") && (
              <button
                onClick={() => handleProcess(file)}
                disabled={disableActions}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-2 text-xs font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isThisFileProcessing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Processing...
                  </>
                ) : file.status === "failed" ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Processing
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Process Document
                  </>
                )}
              </button>
            )}

            {/* Current file processing information */}
            {isThisFileProcessing && (
              <div className="mt-3 rounded-xl border border-yellow-500/10 bg-yellow-500/5 px-3 py-2 text-center text-[11px] text-yellow-400">
                Extracting text, creating chunks and
                generating embeddings...
              </div>
            )}

            {/* Already processing according to backend */}
            {file.status === "processing" &&
              !isThisFileProcessing && (
                <div className="mt-3 rounded-xl border border-yellow-500/10 bg-yellow-500/5 px-3 py-2 text-center text-[11px] text-yellow-400">
                  This document is currently being processed.
                </div>
              )}
          </div>
        );
      })}

      {/* Delete Confirmation Modal */}
      <Transition
        appear
        show={deleteTarget !== null}
        as={Fragment}
      >
        <Dialog
          as="div"
          className="relative z-50"
          onClose={() => {
            if (!isDeleting) {
              setDeleteTarget(null);
            }
          }}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70" />
          </Transition.Child>

          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-xl">
                <DialogTitle className="text-lg font-semibold text-white">
                  Delete file?
                </DialogTitle>

                <p className="mt-2 text-sm text-zinc-400">
                  This will permanently delete{" "}
                  <span className="font-medium text-white">
                    {deleteTarget?.originalName}
                  </span>
                  .
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  All generated document chunks and
                  embeddings will also be removed.
                </p>

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    onClick={() =>
                      setDeleteTarget(null)
                    }
                    disabled={isDeleting}
                    className="rounded-lg border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    disabled={isDeleting}
                    onClick={confirmDelete}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isDeleting
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </DialogPanel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
};

export default UploadedFiles;
