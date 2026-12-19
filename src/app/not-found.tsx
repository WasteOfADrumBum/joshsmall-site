import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { profile } from "@/content/site";

// Unknown URLs and notFound() both render this. Its own title replaces the default page's second
// <title>, and canonical: null drops the root layout's canonical, so a 404 never claims to be "/".
// Next.js adds the noindex robots tag to every 404 response itself.
export const metadata: Metadata = {
  title: `Page not found | ${profile.name}`,
  description: "This page does not exist. Head back to the home page.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-bg"
      >
        Skip to content
      </a>
      <header className="border-b border-line">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-4xl items-center px-5 sm:px-8">
          <Link href="/" className="text-lg font-bold tracking-tight">
            <span className="text-accent">J</span>oshua <span className="text-accent-2">M</span>.{" "}
            <span className="text-accent-3">S</span>mall
          </Link>
        </nav>
      </header>

      <main id="main" className="px-5 py-24 sm:px-8 md:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">Error 404</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-6xl">Page not found</h1>
          <div aria-hidden="true" className="grad-border mt-6 h-1 w-24 rounded-full" />
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted">
            There&apos;s nothing at this address. It may have moved, or the link may have a typo.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              className="btn-grad inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold"
            >
              <ArrowLeft aria-hidden="true" size={18} /> Back to the home page
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center rounded-full border border-line px-6 py-3 font-semibold transition-colors hover:border-accent hover:bg-surface"
            >
              See my projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
