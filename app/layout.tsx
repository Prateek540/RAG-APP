// app/layout.tsx

import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ReactQueryProvider } from "@/providers/react-query-provider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "Doc Q&A App",
    template: "%s | Doc Q&A App",
  },
  description:
    "Upload documents and ask questions with a private AI-powered knowledge assistant.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <ReactQueryProvider>
          {children}
          <Toaster richColors position="top-right" />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
