// app/(auth)/login/page.tsx

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLogin } from "@/features/auth/hooks/useLogin";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email"),

  password: z.string().min(5, "Password must be at least 5 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();

  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        toast.success("Logged in successfully");

        router.replace("/dashboard");
        router.refresh();
      },

      onError: (error: Error) => {
        toast.error(error.message);
      },
    });
  };
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Welcome back</h1>

        <p className="mt-2 text-zinc-400">
          Sign in to continue your document chat workspace.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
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
            <p className="mt-2 text-sm text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium text-zinc-300">
              Password
            </label>

            <Link
              href="/forgot-password"
              className="text-sm text-violet-400 hover:text-violet-300"
            >
              Forgot password?
            </Link>
          </div>

          <input
            {...register("password")}
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-2xl border border-white/10 bg-[#0b1120] px-4 py-3 text-white outline-none transition focus:border-violet-500"
          />

          {errors.password && (
            <p className="mt-2 text-sm text-red-400">
              {errors.password.message}
            </p>
          )}
        </div>

        {loginMutation.error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {loginMutation.error.message}
          </div>
        )}

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {loginMutation.isPending ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-sm text-zinc-500">OR</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

        <button
          onClick={() => {
            window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`;
          }}
        className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10"
      >
        Continue with Google
      </button>

      <p className="mt-8 text-center text-sm text-zinc-400">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-violet-400 hover:text-violet-300"
        >
          Create account
        </Link>
      </p>
    </div>
  );
}
