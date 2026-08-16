"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export function NewChatButton() {
  const router = useRouter();

  return (
    <button
      onClick={() =>
        router.push("/dashboard")
      }
      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-medium transition hover:opacity-90"
    >
      <Plus className="h-4.5 w-4.5" />
      New Chat
    </button>
  );
}
