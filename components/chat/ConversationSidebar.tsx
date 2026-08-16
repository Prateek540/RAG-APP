"use client";

import Link from "next/link";
import {
  Fragment,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Dialog, DialogPanel, DialogTitle, Menu, Transition } from "@headlessui/react";
import {
  Search,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { useConversations } from "@/features/chat/hooks/useConversations";
import { useDeleteConversation } from "@/features/chat/hooks/useDeleteConversation";
import { useRenameConversation } from "@/features/chat/hooks/useRenameConversation";

function ConversationItem({
  conversation,
  activeConversation,
  onDeleted,
}: {
  conversation: {
    id: string;
    title: string;
    updatedAt: string;
  };
  activeConversation: string | null;
  onDeleted: () => void;
}) {
  const renameMutation = useRenameConversation();
  const deleteMutation = useDeleteConversation();

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(conversation.title);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const startEditing = () => {
    setTitle(conversation.title);
    setEditing(true);
  };

  const save = async () => {
    const newTitle = title.trim();

    if (!newTitle) {
      setTitle(conversation.title);
      setEditing(false);
      return;
    }

    if (newTitle === conversation.title) {
      setEditing(false);
      return;
    }

    try {
      await renameMutation.mutateAsync({
        id: conversation.id,
        title: newTitle,
      });
      setEditing(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to rename conversation"
      );
    }
  };

  const updatedLabel = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(new Date(conversation.updatedAt));

  return (
    <>
      <div
        className={`group flex items-center justify-between gap-2.5 rounded-2xl border px-2.5 py-2.5 transition ${
          activeConversation === conversation.id
            ? "border-cyan-400/30 bg-cyan-400/10"
            : "border-white/10 bg-white/5 hover:bg-white/10"
        } ${
          editing
            ? "ring-1 ring-white/20"
            : ""
        }`}
      >
        {editing ? (
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                save();
              }

              if (e.key === "Escape") {
                setTitle(conversation.title);
                setEditing(false);
              }
            }}
            className="w-full bg-transparent text-sm outline-none"
          />
        ) : (
          <Link
            href={`/dashboard?conversationId=${conversation.id}`}
            className="min-w-0 flex-1"
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  activeConversation === conversation.id
                    ? "bg-cyan-300"
                    : "bg-white/20"
                }`}
              />

              <span
                className={`truncate text-sm ${
                  activeConversation === conversation.id
                    ? "font-medium text-white"
                    : "text-zinc-300"
                }`}
              >
                {conversation.title}
              </span>
            </div>

            <p className="mt-1 pl-4 text-[11px] text-zinc-500">
              Updated {updatedLabel}
            </p>
          </Link>
        )}

        {!editing && (
          <Menu as="div" className="relative">
            <Menu.Button className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white">
              <MoreHorizontal size={18} />
            </Menu.Button>

            <Menu.Items className="absolute right-0 z-50 mt-2 w-40 rounded-xl border border-white/10 bg-[#111827] p-2 shadow-lg focus:outline-none">
              <Menu.Item>
                {({ focus }) => (
                  <button
                    onClick={startEditing}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                      focus ? "bg-white/10" : ""
                    }`}
                  >
                    <Pencil size={16} />
                    Rename
                  </button>
                )}
              </Menu.Item>

              <Menu.Item>
                {({ focus }) => (
                  <button
                    onClick={() => setDeleteOpen(true)}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 ${
                      focus ? "bg-red-500/10" : ""
                    }`}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Menu>
        )}
      </div>

      <Transition appear show={deleteOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50"
          onClose={() => setDeleteOpen(false)}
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
                  Delete conversation?
                </DialogTitle>

                <p className="mt-2 text-sm text-zinc-400">
                  This action cannot be undone.
                </p>

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    onClick={() => setDeleteOpen(false)}
                    className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/10"
                  >
                    Cancel
                  </button>

                  <button
                    disabled={deleteMutation.isPending}
                    onClick={async () => {
                      try {
                        await deleteMutation.mutateAsync(conversation.id);
                        setDeleteOpen(false);
                        onDeleted();
                      } catch (error) {
                        toast.error(
                          error instanceof Error
                            ? error.message
                            : "Failed to delete conversation"
                        );
                      }
                    }}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    {deleteMutation.isPending ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </DialogPanel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}

export function ConversationSidebar() {
  const { data, isLoading } = useConversations();

  const router = useRouter();
  const searchParams = useSearchParams();

  const activeConversation = searchParams.get("conversationId");
  const [query, setQuery] = useState("");

  const filteredConversations = useMemo(() => {
    if (!data?.length) return [];

    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return data;
    }

    return data.filter((conversation) =>
      conversation.title.toLowerCase().includes(normalizedQuery)
    );
  }, [data, query]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-white/10 px-1 pb-3 pt-4 sm:px-3 sm:pt-5">
        <div className="mb-3 flex items-center justify-between gap-3 px-1.5">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">
            Recent Chats
          </p>

          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-zinc-400">
            {data?.length ?? 0} total
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
          <Search className="h-3.5 w-3.5 shrink-0 text-zinc-500" />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter chats"
            className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-zinc-600"
          />
        </div>
      </div>

      <div className="chat-scrollbar min-h-0 flex-1 overflow-y-auto px-1 pb-3 pt-3 sm:px-3 sm:pr-2">
        {isLoading ? (
          <div className="text-xs text-zinc-400">Loading...</div>
        ) : !data?.length ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-5 text-center">
            <MessageSquare className="mx-auto mb-2.5 h-7 w-7 text-zinc-500" />

            <p className="text-xs text-zinc-400">No conversations yet</p>

            <p className="mt-2 text-[11px] text-zinc-500">
              Your chats will appear here.
            </p>
          </div>
        ) : !filteredConversations.length ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-5 text-center">
            <MessageSquare className="mx-auto mb-2.5 h-7 w-7 text-zinc-500" />

            <p className="text-xs text-zinc-400">No matches found</p>

            <p className="mt-2 text-[11px] text-zinc-500">
              Try a different conversation title.
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {filteredConversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                activeConversation={activeConversation}
                onDeleted={() => {
                  if (activeConversation === conversation.id) {
                    router.push("/dashboard");
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
