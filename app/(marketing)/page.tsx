import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bento — AI Financial Assistant | Save $500-2,000/Year Automatically",
  description:
    "Bento finds forgotten subscriptions, negotiates bills lower, files refunds, and tracks warranties — automatically. Free 2-minute scan. Weekend deal: $9 lifetime access.",
  openGraph: {
    title: "Bento — AI Financial Assistant",
    description:
      "Find wasted subscriptions, negotiate bills lower, and save $500-2,000/year automatically. Free scan in 2 minutes.",
    url: "https://bento.ctonew.app",
    siteName: "Bento",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bento — Save Money While You Sleep",
    description:
      "Find wasted subscriptions, negotiate bills, and save $500-2,000/year. Free scan.",
  },
};

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background gradient + pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/60 dark:from-emerald-950/20 dark:via-background dark:to-teal-950/20 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25px 25px, #000 1px, transparent 0)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Floating blobs */}
        <div className="absolute top-20 left-[15%] w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none animate-float" />
        <div
          className="absolute bottom-10 right-[10%] w-80 h-80 bg-teal-300/15 rounded-full blur-3xl pointer-events-none animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="container relative flex flex-col items-center text-center gap-6">
          {/* Animated gradient badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-emerald-950/30 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300 animate-gradient-x bg-[length:200%_200%]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-subtle absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            AI-powered life admin
          </div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your money works harder
            <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-500 bg-clip-text text-transparent animate-gradient-x bg-[length:200%_200%]">
              while you sleep
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            Bento plugs into your financial accounts and automatically saves you
            money — canceling forgotten subscriptions, negotiating bills lower,
            filing refunds, and tracking warranties. The average customer saves
            $500–$2,000/year with zero ongoing effort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/calculator"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 hover:from-emerald-600 hover:to-teal-600 hover:shadow-xl hover:shadow-emerald-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Find Your Money Leaks — Free
            </Link>
            <Link
              href="/lifetime"
              className="inline-flex items-center justify-center rounded-lg border-2 border-emerald-200 dark:border-emerald-800 px-8 py-4 text-base font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              $9 Lifetime Deal
            </Link>
          </div>
          <p className="text-sm text-muted-foreground pt-2">
            Free scan &middot; No account required &middot; Takes 2 minutes
          </p>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-4 pt-4 text-sm text-muted-foreground">
            <span>🔒 Bank-level encryption</span>
            <span className="hidden sm:inline">·</span>
            <span>⏱️ 2-minute scan</span>
            <span className="hidden sm:inline">·</span>
            <span>🛡️ Double money-back guarantee</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              How it works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to start saving money automatically.
            </p>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                title: "Connect your accounts",
                description:
                  "Link your bank and credit cards securely. Bento scans for recurring charges, subscriptions, and bills automatically.",
              },
              {
                title: "Get your Money Leak Report",
                description:
                  "See exactly how much you're losing to forgotten subscriptions, overpriced bills, and missed refunds — in minutes.",
              },
              {
                title: "Start saving automatically",
                description:
                  "Bento negotiates bills, cancels waste, and files refunds while you sleep. Watch your Savings Score climb.",
              },
            ].map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-2xl font-bold text-white shadow-lg shadow-emerald-500/20">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Subtle dots pattern */}
        <div className="absolute inset-0 bg-dots text-emerald-900/[0.04] dark:text-emerald-100/[0.03] pointer-events-none" />
        <div className="container relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              What Bento does for you
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Six ways Bento saves you money — automatically, while you sleep.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "🔍",
                title: "Finds forgotten subscriptions",
                desc: "Scans your bank statements for recurring charges you forgot about. The average person has 3-5 unused subscriptions.",
              },
              {
                icon: "💬",
                title: "Negotiates bills lower",
                desc: "Generates personalized scripts to lower your internet, phone, and insurance bills. Average savings: $30-80/month per bill.",
              },
              {
                icon: "💰",
                title: "Files refunds for you",
                desc: "Detects price drops, late deliveries, and service outages — then files refund claims automatically.",
              },
              {
                icon: "📋",
                title: "Tracks warranties",
                desc: "Keeps receipts and alerts you before warranties expire. Never miss a claim window again.",
              },
              {
                icon: "📊",
                title: "Monitors your credit",
                desc: "Watches for changes, alerts you to issues, and provides tips to improve your score over time.",
              },
              {
                icon: "🏆",
                title: "Scores your savings",
                desc: "A credit score for your frugality — compete with yourself and friends. See your number climb every month.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="rounded-xl border border-border/60 bg-card p-6 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/30 to-transparent dark:from-emerald-950/10 pointer-events-none" />
        <div className="container relative">
          <div className="grid gap-8 md:grid-cols-3 text-center">
            {[
              { value: "$847", label: "Average savings per user per year" },
              { value: "2 min", label: "Time to complete the free scan" },
              {
                value: "$500",
                label: "Money-back guarantee threshold",
              },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-extrabold mb-3 bg-gradient-to-br from-emerald-600 via-teal-500 to-emerald-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 animate-gradient-x bg-[length:200%_200%]" />
        <div className="absolute inset-0 bg-dots text-white/[0.06] pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container relative text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
            Find out how much you&apos;re losing
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Take the free Money Leak Quiz. See exactly where your money is
            going — in 2 minutes. No account needed.
          </p>
          <Link
            href="/calculator"
            className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-emerald-700 shadow-xl shadow-black/10 hover:bg-white/95 hover:shadow-2xl hover:shadow-black/15 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Scan Your Money Leaks — Free
          </Link>
          <p className="text-sm text-white/60 mt-4">
            No credit card required &middot; Results in 2 minutes
          </p>
        </div>
      </section>
    </div>
  );
}
