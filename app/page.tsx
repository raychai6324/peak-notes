import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black dark:bg-black dark:text-white">
      
      {/* NAVBAR */}
      <header className="w-full flex items-center justify-between px-8 py-6 border-b border-zinc-200 dark:border-zinc-800">
        <h1 className="text-xl font-bold">Peak Notes</h1>

        <nav className="flex gap-6 text-sm">
          <Link href="/pricing" className="hover:opacity-70">
            Pricing
          </Link>
          <Link href="/login" className="hover:opacity-70">
            Login
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black"
          >
            Get Started
          </Link>
        </nav>
      </header>

      {/* HERO SECTION */}
      <main className="flex flex-1 flex-col items-center justify-center text-center px-6">
        <h2 className="text-4xl md:text-6xl font-bold max-w-2xl">
          Study smarter with shared top student notes
        </h2>

        <p className="mt-6 text-zinc-600 dark:text-zinc-400 max-w-xl">
          Peak Notes is a platform where high-performing students upload,
          organize, and share study guides, summaries, and cheat sheets.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            href="/signup"
            className="px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black"
          >
            Start for free
          </Link>

          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-full border border-zinc-300 dark:border-zinc-700"
          >
            Go to dashboard
          </Link>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full text-center text-xs text-zinc-500 py-6 border-t border-zinc-200 dark:border-zinc-800">
        © {new Date().getFullYear()} Peak Notes. All rights reserved.
      </footer>
    </div>
  );
}