"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useSignup } from "@/features/auth/hooks/useSignup";
import { toast } from "sonner";

const signupSchema = z.object({
  firstName: z.string().min(2, "First name is required"),

  lastName: z.string().min(2, "Last name is required"),

  email: z.string().email("Invalid email address"),

  password: z
    .string()
    .min(5, "Password must be at least 5 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/,
      "Password must contain uppercase, lowercase and a number",
    ),
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();

  const signupMutation = useSignup();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data: SignupFormData) => {
    signupMutation.mutate(data, {
      onSuccess: () => {
        toast.success("Account created successfully");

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
        <h1 className="text-3xl font-bold">Create account</h1>

        <p className="mt-2 text-zinc-400">
          Create your workspace for document uploads and AI Q&A.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              First Name
            </label>

            <input
              {...register("firstName")}
              type="text"
              placeholder="John"
              className="w-full rounded-2xl border border-white/10 bg-[#0b1120] px-4 py-3 text-white outline-none transition focus:border-violet-500"
            />

            {errors.firstName && (
              <p className="mt-2 text-sm text-red-400">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Last Name
            </label>

            <input
              {...register("lastName")}
              type="text"
              placeholder="Doe"
              className="w-full rounded-2xl border border-white/10 bg-[#0b1120] px-4 py-3 text-white outline-none transition focus:border-violet-500"
            />

            {errors.lastName && (
              <p className="mt-2 text-sm text-red-400">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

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
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Password
          </label>

          <input
            {...register("password")}
            type="password"
            placeholder="Create password"
            className="w-full rounded-2xl border border-white/10 bg-[#0b1120] px-4 py-3 text-white outline-none transition focus:border-violet-500"
          />

          {errors.password && (
            <p className="mt-2 text-sm text-red-400">
              {errors.password.message}
            </p>
          )}
        </div>

        {signupMutation.error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {(signupMutation.error as Error).message}
          </div>
        )}

        <button
          type="submit"
          disabled={signupMutation.isPending}
          className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {signupMutation.isPending ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-zinc-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-violet-400 hover:text-violet-300"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
