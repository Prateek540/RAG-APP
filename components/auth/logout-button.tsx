// components/auth/logout-button.tsx

"use client";

import { useRouter } from "next/navigation";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { toast } from "sonner";

export function LogoutButton() {
  const router = useRouter();

  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("Logged out successfully");

        router.replace("/login");
        router.refresh();
      },

      onError: () => {
        toast.error("Failed to logout");
      },
    });
  };

  return (
    <button
      onClick={handleLogout}
      disabled={logoutMutation.isPending}
      className="mt-2.5 w-full rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300 transition hover:bg-red-500/20 disabled:opacity-50 sm:text-sm"
    >
      {logoutMutation.isPending ? "Logging out..." : "Logout"}
    </button>
  );
}
