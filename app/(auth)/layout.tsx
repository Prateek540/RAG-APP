// app/(auth)/layout.tsx

import type { ReactNode } from "react";

export const metadata = {
  title: "Sign in",
  description:
    "Access your document Q&A workspace, upload files, and continue chatting with your knowledge base.",
};

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[#030712] text-white lg:grid lg:grid-cols-2">
      {/* Left Side */}
      <div className="relative overflow-hidden border-b border-white/10 px-6 py-10 sm:px-8 sm:py-12 lg:border-b-0 lg:border-r lg:px-12 lg:py-12">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-cyan-500/20 to-transparent" />

        <div className="absolute inset-0">
          <div className="absolute top-20 left-6 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl sm:left-20 sm:h-72 sm:w-72" />
          <div className="absolute bottom-20 right-6 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl sm:right-20 sm:h-72 sm:w-72" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col gap-12">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center font-bold text-lg">
              R
            </div>

            <div>
              <h1 className="text-xl font-semibold">Doc Q&A</h1>
              <p className="text-sm text-zinc-400">Private document chat workspace</p>
            </div>
          </div>

          <div className="max-w-xl">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-zinc-300 backdrop-blur">
              Private document chat and answer generation
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
              Upload files and ask questions from anywhere.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Keep your source documents in one place, search them with natural
              language, and continue conversations on desktop or mobile.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-2xl font-bold">Upload</p>
                <p className="mt-1 text-sm text-zinc-400">Add your own files</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-2xl font-bold">Chat</p>
                <p className="mt-1 text-sm text-zinc-400">Ask questions in context</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-2xl font-bold">Mobile</p>
                <p className="mt-1 text-sm text-zinc-400">Use every feature on small screens</p>
              </div>
            </div>
          </div>

          <p className="text-sm text-zinc-500">
            © 2026 Doc Q&A. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
