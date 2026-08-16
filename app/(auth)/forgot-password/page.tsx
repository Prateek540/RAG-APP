// app/(auth)/forgot-password/page.tsx

"use client";

import Link from "next/link";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useForgotPassword } from "@/features/auth/hooks/useForgotPassword";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),
});

type ForgotPasswordFormData =
  z.infer<
    typeof forgotPasswordSchema
  >;

export default function ForgotPasswordPage() {
  const forgotPasswordMutation =
    useForgotPassword();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } =
    useForm<ForgotPasswordFormData>({
      resolver: zodResolver(
        forgotPasswordSchema
      ),
    });

  const onSubmit = (
    data: ForgotPasswordFormData
  ) => {
    forgotPasswordMutation.mutate(
      data.email,
      {
        onSuccess: () => {
          reset();
        },
      }
    );
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Forgot password
        </h1>

        <p className="mt-2 text-zinc-400">
          Enter your email and we&apos;ll send a reset link for your document
          workspace.
        </p>
      </div>

      <form
        className="space-y-5"
        onSubmit={handleSubmit(
          onSubmit
        )}
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Email
          </label>

          <input
            {...register("email")}
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-white/10 bg-[#0b1120] px-4 py-3 text-white outline-none transition focus:border-violet-500"
          />

          {errors.email && (
            <p className="mt-2 text-sm text-red-400">
              {
                errors.email
                  .message
              }
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={
            forgotPasswordMutation.isPending
          }
          className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {forgotPasswordMutation.isPending
            ? "Sending..."
            : "Send Reset Link"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-zinc-400">
        Back to{" "}
        <Link
          href="/login"
          className="font-medium text-violet-400 hover:text-violet-300"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
