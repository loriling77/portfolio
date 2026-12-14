import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen w-full max-w-[760px] flex-col justify-center px-5 py-20 sm:px-8"
    >
      <span className="section-index">404</span>
      <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
        The page you requested does not exist. Return to the home page to view
        Lori Ling&apos;s portfolio.
      </p>
      <div className="mt-6">
        <Link
          href="/"
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:text-bg"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>
      </div>
    </main>
  );
}
