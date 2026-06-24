import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-mist px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-ember">404</p>
          <h1 className="mt-4 text-4xl font-black text-ink md:text-6xl">Page not found</h1>
          <p className="mt-5 leading-8 text-slate-600">
            The page you requested is unavailable. Return to the homepage or contact Dominion for support.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded bg-ember px-6 py-3 font-bold text-white transition hover:bg-red-700"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
