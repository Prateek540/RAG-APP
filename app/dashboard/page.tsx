// app/dashboard/page.tsx

import { Suspense } from "react";
import {
  FileText,
  Database,
  Sparkles,
  FolderOpen,
  Upload,
} from "lucide-react";

import { getCurrentUser } from "@/lib/server-user";
import { LogoutButton } from "@/components/auth/logout-button";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { ConversationSidebar } from "@/components/chat/ConversationSidebar";
import { NewChatButton } from "@/components/chat/NewChatButton";
import UploadFile from "@/components/files/UploadFile";
import UploadedFiles from "@/components/files/UploadedFiles";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  return (
    <main className="min-h-dvh bg-[#030712] text-white lg:h-dvh lg:overflow-hidden">
      <div className="grid min-h-dvh gap-3 p-3 sm:p-4 lg:h-dvh lg:grid-cols-[250px_minmax(0,1fr)_336px] lg:gap-0 lg:p-0">
        {/* Sidebar */}
        <aside className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#050816] lg:rounded-none lg:border-0 lg:border-r">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 font-bold text-sm">
              R
            </div>

            <div>
              <h1 className="text-base font-semibold">Doc Q&A</h1>
              <p className="text-[11px] text-zinc-400">
                Workspace Dashboard
              </p>
            </div>
          </div>

          <div className="p-4">
            <NewChatButton />
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-3 pb-3">
            <nav className="space-y-1.5">
              {[
                {
                  icon: Sparkles,
                  label: "AI Chat",
                  active: true,
                },
                {
                  icon: FolderOpen,
                  label: "Knowledge Base",
                },
                {
                  icon: Database,
                  label: "Embeddings",
                },
                {
                  icon: FileText,
                  label: "Documents",
                },
              ].map((item) => (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-xs transition sm:text-sm ${
                    item.active
                      ? "bg-white/10 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <item.icon className="h-4.5 w-4.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </nav>

            <Suspense fallback={<div className="text-sm text-zinc-400">Loading conversations...</div>}>
              <ConversationSidebar />
            </Suspense>
          </div>

          <div className="mt-auto border-t border-white/10 p-3">
            <div className="rounded-2xl bg-white/5 p-2.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 font-semibold text-sm">
                  {user?.firstName?.[0]?.toUpperCase() ??
                    "U"}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {user?.firstName} {user?.lastName}
                  </p>

                  <p className="truncate text-[11px] text-zinc-400">
                    {user?.email}
                  </p>
                </div>
              </div>

              <LogoutButton />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex min-h-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#030712] lg:rounded-none lg:border-0">
          <header className="border-b border-white/10 px-4 py-4 sm:px-5">
            <div className="flex flex-col gap-3">
              <div>
                <h2 className="text-xl font-semibold sm:text-2xl">
                  Document Chat Assistant
                </h2>

                <p className="mt-1 max-w-2xl text-xs text-zinc-400 sm:text-sm">
                  Upload a document, start a conversation, and ask questions
                  based on the files you have added.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300">
                  Private workspace
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300">
                  Chats saved automatically
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300">
                  Upload files and ask questions
                </span>
              </div>
            </div>
          </header>

          <div className="grid min-h-0 flex-1 gap-3 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)] lg:p-0">
            <div className="flex min-h-[520px] min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#050816] lg:min-h-0 lg:rounded-none lg:border-0 lg:border-r">
              <Suspense fallback={<div className="flex h-full items-center justify-center p-6 text-sm text-zinc-400">Loading chat...</div>}>
                <ChatWindow />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Right Panel */}
        <aside className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#050816] lg:rounded-none lg:border-0 lg:border-l">
          <div className="border-b border-white/10 p-4">
            <h3 className="text-base font-semibold">
              Knowledge Base
            </h3>

            <p className="mt-1 text-xs text-zinc-400">
              Manage uploaded documents and the files that power your answers.
            </p>
          </div>

          <div className="p-4">
            <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20">
                <Upload className="h-7 w-7 text-cyan-300" />
              </div>

              <h4 className="mt-4 text-base font-semibold">
                Upload Documents
              </h4>

              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Upload PDFs, DOCX, Markdown, or TXT files for document
                question answering.
              </p>

              <UploadFile />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-4">
            <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
              Uploaded Files
            </h4>
            <UploadedFiles />
          </div>
        </aside>
      </div>
    </main>
  );
}
