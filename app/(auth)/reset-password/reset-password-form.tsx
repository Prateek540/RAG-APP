"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useResetPassword } from "@/features/auth/hooks/useResetPassword";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/,
        "Password must contain uppercase, lowercase and a number"
      ),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordForm({
  token,
}: {
  token?: string;
}) {
  const router = useRouter();

  const resetPasswordMutation = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = (data: ResetPasswordFormData) => {
    if (!token) {
      return;
    }

    resetPasswordMutation.mutate(
      {
        token,
        password: data.password,
      },
      {
        onSuccess: () => {
          setTimeout(() => {
            router.replace("/login");
          }, 1500);
        },
      }
    );
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Reset password</h1>

        <p className="mt-2 text-zinc-400">
          Create a new password for your document chat account.
        </p>
      </div>

      {!token && (
        <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
          Invalid password reset link.
        </div>
      )}

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            New Password
          </label>

          <input
            {...register("password")}
            type="password"
            placeholder="Enter new password"
            className="w-full rounded-2xl border border-white/10 bg-[#0b1120] px-4 py-3 text-white outline-none transition focus:border-violet-500"
          />

          {errors.password && (
            <p className="mt-2 text-sm text-red-400">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Confirm Password
          </label>

          <input
            {...register("confirmPassword")}
            type="password"
            placeholder="Confirm new password"
            className="w-full rounded-2xl border border-white/10 bg-[#0b1120] px-4 py-3 text-white outline-none transition focus:border-violet-500"
          />

          {errors.confirmPassword && (
            <p className="mt-2 text-sm text-red-400">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={!token || resetPasswordMutation.isPending}
          className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {resetPasswordMutation.isPending ? "Updating..." : "Update Password"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-zinc-400">
        Back to{" "}
        <Link href="/login" className="font-medium text-violet-400 hover:text-violet-300">
          Login
        </Link>
      </p>
    </div>
  );
}
