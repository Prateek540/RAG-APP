"use client";

import { useEffect, useRef, useState } from "react";
import { Paperclip, Send } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

import { useAskAI } from "@/features/chat/hooks/useAskAI";
import { useConversation } from "@/features/chat/hooks/useConversation";

export function ChatWindow() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const conversationId = searchParams.get("conversationId");

  const [question, setQuestion] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const conversationQuery = useConversation(
    conversationId ?? undefined
  );

  const askMutation = useAskAI();

  const handleSend = () => {
    if (!question.trim() || askMutation.isPending) return;

    const currentQuestion = question.trim();

    setPendingQuestion(currentQuestion);
    setQuestion("");

    askMutation.mutate(
      {
        conversationId: conversationId ?? undefined,
        question: currentQuestion,
      },
      {
        onSuccess: (data) => {
          setPendingQuestion("");

          if (!conversationId) {
            router.replace(
              `/dashboard?conversationId=${data.conversationId}`
            );
          }
        },
        onError: () => {
          setPendingQuestion("");
        },
      }
    );
  };

  const messages = conversationQuery.data?.messages ?? [];
  const conversationTitle =
    conversationQuery.data?.title ?? "New conversation";
  const messageCount = messages.length;
  const hasConversation = !!conversationId;

  const canSend = question.trim().length > 0 && !askMutation.isPending;
  const formatMessageTime = (timestamp: string) =>
    new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(timestamp));

  const latestMessage = messages.at(-1);
  const lastActivityLabel = latestMessage
    ? formatMessageTime(latestMessage.createdAt)
    : "No activity yet";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messageCount, askMutation.isPending, pendingQuestion]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-white/10 bg-[#050816]/95 px-4 py-4 backdrop-blur sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Active conversation
            </p>

            <h3 className="truncate text-lg font-semibold text-white sm:text-xl">
              {conversationTitle}
            </h3>

            <p className="mt-1 text-sm text-zinc-400">
              {hasConversation
                ? `Last update ${lastActivityLabel}`
                : "Ask a question to create your first thread"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              {messageCount} messages
            </span>

            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
              Answers grounded in uploaded files
            </span>
          </div>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="chat-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-8"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          {!conversationId && messages.length === 0 && !askMutation.isPending && (
            <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 px-6 py-10 text-center">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Start with a question
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
                Upload a file on the right, then ask anything about its
                contents. Answers stay tied to the documents in your workspace.
              </p>
            </div>
          )}

          {messages.map((message) =>
            message.role === "assistant" ? (
              <div key={message.id} className="flex gap-3 sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 font-bold sm:h-11 sm:w-11">
                  AI
                </div>

                <div className="max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6">
                  <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {message.message}
                  </p>

                  <p className="mt-3 text-xs text-zinc-500">
                    {formatMessageTime(message.createdAt)}
                  </p>
                </div>
              </div>
            ) : (
              <div key={message.id} className="flex justify-end">
                <div className="max-w-2xl rounded-3xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-4 sm:px-6">
                  <p className="break-words text-sm leading-relaxed sm:text-base">
                    {message.message}
                  </p>

                  <p className="mt-3 text-xs text-white/70">
                    {formatMessageTime(message.createdAt)}
                  </p>
                </div>
              </div>
            )
          )}

          {askMutation.isPending && (
            <>
              <div className="flex justify-end">
                <div className="max-w-2xl rounded-3xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-4 sm:px-6">
                  <p className="break-words text-sm leading-relaxed sm:text-base">
                    {pendingQuestion}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 font-bold sm:h-11 sm:w-11">
                  AI
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6">
                  <p className="animate-pulse text-sm text-zinc-400 sm:text-base">
                    Thinking...
                  </p>
                </div>
              </div>
            </>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t border-white/10 p-4 sm:p-5">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-3 sm:flex-row sm:items-end sm:gap-4 sm:p-4">
          <button
            type="button"
            aria-label="Attach a file"
            className="w-full rounded-2xl bg-white/5 p-3 transition hover:bg-white/10 sm:w-auto"
          >
            <Paperclip className="h-5 w-5" />
          </button>

          <textarea
            rows={1}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask anything..."
            className="max-h-40 min-h-[3rem] flex-1 resize-none bg-transparent py-2 text-sm outline-none sm:py-3"
          />

          <button
            onClick={handleSend}
            disabled={!canSend}
            aria-label="Send question"
            className="rounded-2xl bg-linear-to-r from-violet-600 to-cyan-500 p-3 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
