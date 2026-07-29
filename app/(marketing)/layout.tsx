import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: {
    default: "Bento — AI Financial Assistant | Save $500-2,000/Year Automatically",
    template: "%s | Bento",
  },
  description:
    "Bento finds forgotten subscriptions, negotiates bills lower, files refunds, and tracks warranties — automatically. Free 2-minute scan.",
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 text-white text-sm">
              B
            </span>
            Bento
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-1 sm:gap-4">
            <Link
              href="/#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-md"
            >
              How It Works
            </Link>
            <Link
              href="/calculator"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-md"
            >
              Calculator
            </Link>
            <Link
              href="/lifetime"
              className="relative inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:from-emerald-600 hover:to-teal-600 hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>$9 Lifetime</span>
            </Link>
          </nav>
        </div>
      </header>

      <main>{children}</main>
    </>
  );
}
