import type { Metadata } from "next";

import ResetPasswordForm from "./reset-password-form";

export const metadata: Metadata = {
  title: "Reset password",
  description:
    "Reset the password for your document Q&A workspace.",
};

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams?: {
    token?: string | string[];
  };
}) {
  const token = Array.isArray(searchParams?.token)
    ? searchParams?.token[0]
    : searchParams?.token;

  return <ResetPasswordForm token={token} />;
}
