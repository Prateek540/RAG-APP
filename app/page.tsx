// app/page.tsx

import Link from "next/link";

export const metadata = {
  title: "Document Q&A",
  description:
    "Upload files, build a private knowledge base, and ask questions from your own documents.",
};

export default function HomePage() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#030712] text-white">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 h-125 w-125 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-125 w-125 rounded-full bg-cyan-500/20 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 sm:py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-violet-600 to-cyan-500 font-bold">
              R
            </div>

            <div>
              <h1 className="text-lg font-semibold">Doc Q&A</h1>
              <p className="text-xs text-zinc-400">
                Upload documents and ask questions
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <Link
              href="/login"
              className="rounded-xl border border-white/10 px-5 py-2 text-sm font-medium transition hover:bg-white/5"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 px-5 py-2 text-sm font-semibold transition hover:opacity-90"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pt-16 text-center sm:px-6 sm:pt-20 lg:pt-24">
        <div className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-zinc-300 backdrop-blur">
          Private document chat for teams and individuals
        </div>

        <h2 className="mt-8 max-w-5xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Upload documents and ask questions in plain language.
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Add PDFs, text files, and notes to your knowledge base, then
          chat with the content instead of searching through folders by
          hand.
        </p>

        <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href="/signup"
            className="rounded-2xl bg-linear-to-r from-violet-600 to-cyan-500 px-8 py-4 text-base font-semibold transition hover:opacity-90"
          >
            Create workspace
          </Link>

          <Link
            href="/login"
            className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-base font-medium backdrop-blur transition hover:bg-white/10"
          >
            Login
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid w-full max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <h3 className="text-4xl font-bold">PDF</h3>
            <p className="mt-2 text-zinc-400">Upload support for document chat</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <h3 className="text-4xl font-bold">Ask</h3>
            <p className="mt-2 text-zinc-400">Natural language questions with context</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <h3 className="text-4xl font-bold">Chat</h3>
            <p className="mt-2 text-zinc-400">Answers grounded in your own files</p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid w-full max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Document Uploads",
              desc: "Add PDFs and text files to a private knowledge base.",
            },
            {
              title: "Context-Aware Answers",
              desc: "Get responses based on the files you uploaded.",
            },
            {
              title: "Conversation History",
              desc: "Revisit and rename chat threads from the sidebar.",
            },
            {
              title: "Mobile Friendly",
              desc: "Use the app comfortably on small screens too.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur"
            >
              <div className="mb-4 h-12 w-12 rounded-2xl bg-linear-to-br from-violet-600/30 to-cyan-500/30" />

              <h3 className="text-lg font-semibold">{item.title}</h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 mb-20 w-full max-w-5xl rounded-4xl border border-white/10 bg-linear-to-br from-violet-600/20 to-cyan-500/10 p-8 backdrop-blur sm:p-10">
          <h3 className="text-3xl font-bold sm:text-4xl">
            Start chatting with your documents today
          </h3>

          <p className="mt-4 text-zinc-300">
            Create a workspace, upload your files, and ask questions
            without losing context.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-flex rounded-2xl bg-white px-8 py-4 font-semibold text-black transition hover:opacity-90"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </main>
  );
}
