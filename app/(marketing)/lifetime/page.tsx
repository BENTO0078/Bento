import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Zap,
  RefreshCw,
  CreditCard,
  BadgeCheck,
  Infinity,
  Gift,
  ShieldCheck,
  Star,
  ArrowRight,
  Sparkles,
  UserCheck,
  Clock,
  Search,
  ClipboardCheck,
  TrendingUp,
  Building2,
  Briefcase,
  Users,
  Gem,
  Crown,
} from "lucide-react";
import FlashSaleCountdown from "@/components/marketing/flash-sale-countdown";
import SoldCounter from "@/components/marketing/sold-counter";

export const metadata: Metadata = {
  title: "Bento Lifetime Deal — This Weekend Only ($9–$999)",
  description:
    "This weekend only: get Bento lifetime access from $9 DIY to $999 complete financial overhaul. Every tier includes a savings guarantee.",
  alternates: {
    canonical: "https://bento.ctonew.app/lifetime",
  },
  openGraph: {
    title: "Bento Lifetime Deal — This Weekend Only",
    description:
      "Four tiers this weekend: $9 DIY, $99 personal audit, $499 business audit, or $999 complete overhaul. Guaranteed savings or your money back. Limited spots.",
    url: "https://bento.ctonew.app/lifetime",
    siteName: "Bento",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bento Lifetime Deal — This Weekend Only",
    description:
      "$9 DIY, $99 personal audit, $499 business audit, or $999 complete overhaul. Guaranteed savings on every tier. Limited spots available.",
  },
};

const STRIPE_LINK = "https://buy.stripe.com/14A5kCaDk74K4cmf5g1ZS0d";
const PREMIUM_LINK = "https://buy.stripe.com/00w8wO3aS4WC6ku5uG1ZS0e";
const BUSINESS_LINK = "https://buy.stripe.com/7sY00i7r888OaAK9KW1ZS0f";
const OVERHAUL_LINK = "https://buy.stripe.com/6oUcN4eTA4WC6ku5uG1ZS0g";

const features = [
  {
    title: "Unlimited Subscription Tracking",
    description:
      "Bento scans every bank and credit card account you link — no caps, no limits. Find every subscription you're paying for.",
    icon: <CreditCard className="h-5 w-5" />,
  },
  {
    title: "Automatic Bill Negotiation",
    description:
      "Our AI negotiates with internet, cable, insurance, and phone providers on your behalf. Lower bills without lifting a finger.",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    title: "Refund Filing",
    description:
      "Price drops, late deliveries, service outages — Bento files refund claims automatically whenever you're owed money.",
    icon: <RefreshCw className="h-5 w-5" />,
  },
  {
    title: "Warranty Tracking",
    description:
      "Never lose a warranty again. Bento tracks every purchase receipt and alerts you before coverage expires.",
    icon: <Shield className="h-5 w-5" />,
  },
  {
    title: "Credit Monitoring",
    description:
      "Automated credit score tracking with alerts for changes and personalized improvement recommendations.",
    icon: <BadgeCheck className="h-5 w-5" />,
  },
  {
    title: "Savings Score & Leaderboard",
    description:
      "Earn a Savings Score for every dollar saved. Compete on the leaderboard and share your wins.",
    icon: <Star className="h-5 w-5" />,
  },
  {
    title: "All Future Features Included",
    description:
      "Every feature we build — tax document organization, medical bill audits, family plans, and more — is yours forever.",
    icon: <Infinity className="h-5 w-5" />,
  },
  {
    title: "No Recurring Fees, Ever",
    description:
      "Pay $9 once and you're done. No monthly charges, no annual renewals, no surprise price hikes. Bento works for you forever.",
    icon: <Gift className="h-5 w-5" />,
  },
];

const diyFeatures = [
  "Full Bento Consumer plan — lifetime access",
  "Unlimited subscription tracking",
  "Automatic bill negotiation",
  "Refund filing & price-drop alerts",
  "Warranty tracking & credit monitoring",
  "Savings Score & leaderboard",
  "All future features included",
  "No recurring fees, ever",
];

const premiumFeatures = [
  { text: "Manual subscription audit — I review every charge", icon: <Search className="h-4 w-4" /> },
  { text: "Bill negotiation analysis — exact scripts & targets", icon: <ClipboardCheck className="h-4 w-4" /> },
  { text: "Refund opportunities — every purchase scanned", icon: <RefreshCw className="h-4 w-4" /> },
  { text: "Warranty check — all active warranties documented", icon: <Shield className="h-4 w-4" /> },
  { text: "Personalized savings plan — prioritized by impact", icon: <TrendingUp className="h-4 w-4" /> },
  { text: "Detailed report delivered within 24 hours", icon: <Clock className="h-4 w-4" /> },
  { text: "Includes $9 DIY lifetime access for free", icon: <Gift className="h-4 w-4" /> },
  { text: "$500+ savings guaranteed or full refund", icon: <ShieldCheck className="h-4 w-4" /> },
];

const businessFeatures = [
  { text: "Full audit of all SaaS subscriptions & vendor contracts", icon: <Search className="h-4 w-4" /> },
  { text: "Business rate negotiation with every provider", icon: <Briefcase className="h-4 w-4" /> },
  { text: "Identify redundant tools & overlapping services", icon: <RefreshCw className="h-4 w-4" /> },
  { text: "Team-wide savings plan with prioritized actions", icon: <Users className="h-4 w-4" /> },
  { text: "Detailed savings report delivered within 48 hours", icon: <Clock className="h-4 w-4" /> },
  { text: "Unlimited business subscription monitoring access", icon: <Building2 className="h-4 w-4" /> },
  { text: "Includes Bento lifetime for your whole team", icon: <Gift className="h-4 w-4" /> },
  { text: "$2,000+ savings target or partial refund", icon: <ShieldCheck className="h-4 w-4" /> },
];

const overhaulFeatures = [
  { text: "Personal finance audit — every account reviewed", icon: <Search className="h-4 w-4" /> },
  { text: "Business subscription & vendor contract audit", icon: <Building2 className="h-4 w-4" /> },
  { text: "Negotiate ALL your bills — personal & business", icon: <Briefcase className="h-4 w-4" /> },
  { text: "File ALL eligible refunds across every account", icon: <RefreshCw className="h-4 w-4" /> },
  { text: "12 months Bento Family Plan included ($588 value)", icon: <Users className="h-4 w-4" /> },
  { text: "Quarterly financial check-ins for a full year", icon: <Clock className="h-4 w-4" /> },
  { text: "Priority support — direct line, always", icon: <Gem className="h-4 w-4" /> },
  { text: "Guaranteed $5,000+ in identified savings", icon: <ShieldCheck className="h-4 w-4" /> },
];

const testimonials = [
  {
    quote:
      "I bought the lifetime deal 4 months ago and Bento has already saved me $1,340. The bill negotiation alone got my internet down by $35/month. Best money I've ever spent.",
    name: "Sarah Chen",
    role: "Product Designer",
  },
  {
    quote:
      "I was skeptical about 'lifetime' deals, but Bento has been a game-changer. Found 7 subscriptions I forgot about and negotiated my car insurance down. ROI in under 1 month at this price.",
    name: "Marcus Johnson",
    role: "Software Engineer",
  },
  {
    quote:
      "The peace of mind alone is worth it. Knowing Bento is constantly watching for refunds, tracking warranties, and monitoring my credit — I don't have to think about any of it.",
    name: "Rachel Kim",
    role: "Marketing Director",
  },
];

const faqs = [
  {
    question: "Is this really a lifetime deal?",
    answer:
      "Yes — one payment of $9 gives you lifetime access to Bento's Consumer plan. No monthly fees, no annual charges, no expiration. As long as Bento exists, your account stays active with full access.",
  },
  {
    question: "What's the difference between the $9 and $99 options?",
    answer:
      "The $9 tier is DIY software — you get full lifetime access to Bento and run everything yourself. The $99 tier is Done-For-You: I personally audit your finances, find every savings opportunity, and deliver a detailed report within 24 hours. It also includes the $9 lifetime plan for free. If I don't find at least $500 in savings, you get a full refund.",
  },
  {
    question: "What if Bento shuts down?",
    answer:
      "We're building Bento for the long haul with a sustainable business model. In the unlikely event we ever had to shut down, we'd provide at least 12 months notice and help you export all your data. And with our 30-day money-back guarantee, your purchase is protected.",
  },
  {
    question: "Can I upgrade to Family or Concierge later?",
    answer:
      "Lifetime deal holders get the Consumer plan forever. If you want to add Family (up to 4 members) or Concierge (human-in-the-loop support), you can upgrade at a deeply discounted rate — lifetime members get 50% off any plan upgrade.",
  },
  {
    question: "How many accounts can I link?",
    answer:
      "Unlimited. Link as many bank accounts, credit cards, and email accounts as you want. Bento's lifetime deal includes unlimited account linking — no caps.",
  },
  {
    question: "Do I get new features as they're released?",
    answer:
      "Absolutely. Every new feature we build — tax document organization, medical bill audits, price-drop alerts, and whatever comes next — is included in your lifetime plan at no extra cost.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. Bento uses bank-level 256-bit encryption for all data. We never store your banking credentials — we use Plaid for secure account linking. Your financial data is read-only; Bento can never move your money.",
  },
  {
    question: "What happens after I buy?",
    answer:
      "You'll receive an email with a link to create your Bento account. Once you're in, connect your accounts and Bento starts scanning immediately. Most users see their first savings within 48 hours. For $99 audit customers, you'll also receive a detailed savings report within 24 hours.",
  },
  {
    question: "How does the money-back guarantee work?",
    answer:
      "For the $9 DIY plan: if Bento doesn't save you at least $500 in your first year, we'll refund you $18 — double your money back. For the $99 audit: if I don't find at least $500 in savings opportunities in your personal audit, you get a full $99 refund. No risk either way.",
  },
  {
    question: "Are there really only 10 audit spots?",
    answer:
      "Yes. I'm personally reviewing each set of finances, which takes real time and attention. I can only do 10 thorough audits this weekend. Once they're sold, the $99 option disappears — first come, first served.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Bento Lifetime Deal",
  description:
    "Bento is an AI life-admin assistant that turns saving money into a game. Four tiers this weekend: $9 DIY software, $99 personal finance audit, $499 business subscription audit, and $999 complete financial overhaul. Every tier includes a savings guarantee.",
  brand: {
    "@type": "Brand",
    name: "Bento",
  },
  offers: [
    {
      "@type": "Offer",
      name: "DIY Lifetime Software",
      price: "9.00",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: "2026-07-25",
      validThrough: "2026-07-31",
      url: "https://bento.ctonew.app/lifetime",
      description: "Full Bento Consumer plan — lifetime access. Unlimited subscription tracking, automatic bill negotiation, refund filing, warranty tracking, credit monitoring, and all future features included.",
    },
    {
      "@type": "Offer",
      name: "Personal Finance Audit",
      price: "99.00",
      priceCurrency: "USD",
      availability: "https://schema.org/LimitedAvailability",
      validFrom: "2026-07-25",
      validThrough: "2026-07-31",
      url: "https://bento.ctonew.app/lifetime",
      description: "Done-for-you personal finance audit. Manual subscription review, bill negotiation analysis, refund opportunity scan, warranty check, and personalized savings plan. $500+ savings guaranteed or full refund.",
    },
    {
      "@type": "Offer",
      name: "Business Subscription Audit",
      price: "499.00",
      priceCurrency: "USD",
      availability: "https://schema.org/LimitedAvailability",
      validFrom: "2026-07-25",
      validThrough: "2026-07-31",
      url: "https://bento.ctonew.app/lifetime",
      description: "For freelancers, agencies, and small businesses. Full audit of all SaaS subscriptions and vendor contracts, business rate negotiation, redundant tool identification, and team-wide savings plan. $2,000+ savings target.",
    },
    {
      "@type": "Offer",
      name: "Complete Financial Overhaul",
      price: "999.00",
      priceCurrency: "USD",
      availability: "https://schema.org/LimitedAvailability",
      validFrom: "2026-07-25",
      validThrough: "2026-07-31",
      url: "https://bento.ctonew.app/lifetime",
      description: "The full financial reset. Personal and business audit, negotiate all bills, file all eligible refunds, 12 months Bento Family Plan, quarterly check-ins for a full year, and priority support. Guaranteed $5,000+ in identified savings.",
    },
  ],
};

export default function LifetimePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-col">
      {/* ── Flash Sale Countdown Banner ── */}
      <div className="bg-red-50 dark:bg-red-950/20 border-b border-red-200 dark:border-red-800">
        <div className="container py-3 text-center">
          <FlashSaleCountdown />
        </div>
      </div>

      {/* ── Flash Sale Urgency Banner ── */}
      <div className="bg-amber-50 dark:bg-amber-950/20 border-b border-amber-200 dark:border-amber-800">
        <div className="container py-2.5 text-center">
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
            ⚡ Flash Sale: $9 lifetime to $999 complete overhaul. This weekend only.
          </p>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/40 via-transparent to-transparent dark:from-emerald-950/15 pointer-events-none" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-emerald-300/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-300/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative text-center">
          <div className="max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-red-400 bg-red-50 dark:bg-red-950/30 px-4 py-1.5 text-sm font-bold text-red-700 dark:text-red-300 mb-6 animate-pulse">
              <Sparkles className="h-4 w-4" />
              24-Hour Flash Sale
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-4">
              Bento Lifetime Deal — This Weekend Only
            </h1>

            <p className="text-lg text-muted-foreground md:text-xl mb-2 max-w-2xl mx-auto">
              Four ways to save. From{" "}
              <span className="font-semibold text-foreground">$9 DIY software</span> to{" "}
              <span className="font-semibold text-foreground">$999 complete overhaul</span>.
              Every tier comes with a savings guarantee.
            </p>

            <p className="text-sm text-red-600 dark:text-red-400 font-semibold mb-8">
              ⏰ All deals end Sunday at midnight.
            </p>

            {/* Social Proof */}
            <div className="flex items-center justify-center gap-6 pt-6 border-t border-border/50 flex-wrap">
              <SoldCounter />
              <div className="hidden sm:block h-5 w-px bg-border" />
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-medium text-muted-foreground">
                  30-day money-back guarantee
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Two Pricing Tiers ── */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Choose your path to savings
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              DIY software, personal audit, business audit, or a complete financial overhaul. Every option pays for itself — fast.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
            {/* ── $9 DIY Tier ── */}
            <div className="rounded-2xl border-2 border-border bg-card p-8 flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5 hover:border-emerald-200 hover:-translate-y-1">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-3">
                  <Zap className="h-3 w-3" />
                  DIY Software
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">$9</span>
                  <span className="text-muted-foreground text-sm">one-time</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="line-through">$228/year</span> — lifetime access, all features included.
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {diyFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <ShieldCheck className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={STRIPE_LINK}
                className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-500/25 hover:from-emerald-600 hover:to-teal-600 hover:shadow-xl hover:shadow-emerald-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] w-full"
              >
                {/* Shimmer overlay */}
                <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ backgroundSize: "200% 100%" }} />
                Get DIY Lifetime Access — $9
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="text-xs text-muted-foreground text-center mt-3">
                First 35 buyers &middot; Double-your-money-back guarantee
              </p>
            </div>

            {/* ── $99 Premium Tier ── */}
            <div className="rounded-2xl border-2 border-amber-400 bg-card p-8 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/20 hover:-translate-y-1">
              {/* Most Popular badge */}
              <div className="absolute -left-0 top-8">
                <div className="bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-r-full shadow-lg">
                  Most Popular
                </div>
              </div>
              {/* Urgency badge */}
              <div className="absolute -right-0 top-6">
                <div className="bg-red-600 text-white text-xs font-bold px-4 py-1.5 rounded-l-full shadow-lg animate-pulse">
                  Only 10 spots
                </div>
              </div>

              <div className="mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-900/30 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 mb-3">
                  <UserCheck className="h-3 w-3" />
                  Done-For-You
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">$99</span>
                  <span className="text-muted-foreground text-sm">one-time</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  I&apos;ll personally review your finances and deliver a savings report within 24 hours.
                </p>
              </div>

              {/* Premium features */}
              <ul className="space-y-3 mb-6 flex-1">
                {premiumFeatures.map((f) => (
                  <li key={f.text} className="flex items-start gap-2.5 text-sm">
                    <span className="text-amber-500 mt-0.5 shrink-0">{f.icon}</span>
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>

              {/* Guarantee highlight */}
              <div className="rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 p-4 mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <span className="text-sm font-bold text-amber-800 dark:text-amber-200">
                    $500+ Savings Guarantee
                  </span>
                </div>
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  If I don&apos;t find at least $500 in savings opportunities, you get a full refund — no questions asked.
                </p>
              </div>

              <a
                href={PREMIUM_LINK}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 px-6 py-3.5 text-base font-bold text-white shadow-lg hover:bg-amber-700 transition-all hover:scale-[1.01] active:scale-[0.98] w-full"
              >
                Get Personal Audit — $99
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="text-xs text-muted-foreground text-center mt-3">
                Only 10 spots this weekend &middot; Includes $9 lifetime plan free
              </p>
            </div>
          </div>

          {/* ── Row 2: Business + Overhaul ── */}
          <div className="grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto mt-8">
            {/* ── $499 Business Audit Tier ── */}
            <div className="rounded-2xl border-2 border-indigo-300 dark:border-indigo-700 bg-card p-8 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-400 hover:-translate-y-1">
              {/* Urgency badge */}
              <div className="absolute -right-0 top-6">
                <div className="bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-l-full shadow-lg">
                  Only 10 spots
                </div>
              </div>

              <div className="mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-3">
                  <Building2 className="h-3 w-3" />
                  Business
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">$499</span>
                  <span className="text-muted-foreground text-sm">one-time</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  For freelancers, agencies &amp; small businesses. Complete SaaS &amp; vendor contract audit.
                </p>
              </div>

              <ul className="space-y-3 mb-6 flex-1">
                {businessFeatures.map((f) => (
                  <li key={f.text} className="flex items-start gap-2.5 text-sm">
                    <span className="text-indigo-500 mt-0.5 shrink-0">{f.icon}</span>
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>

              {/* Guarantee highlight */}
              <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 p-4 mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="text-sm font-bold text-indigo-800 dark:text-indigo-200">
                    $2,000+ Savings Target
                  </span>
                </div>
                <p className="text-xs text-indigo-700 dark:text-indigo-300">
                  We target $2,000+ in business savings. If we fall significantly short, a partial refund is available.
                </p>
              </div>

              <a
                href={BUSINESS_LINK}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-lg hover:bg-indigo-700 transition-all hover:scale-[1.01] active:scale-[0.98] w-full"
              >
                Get Business Audit — $499
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="text-xs text-muted-foreground text-center mt-3">
                Only 10 spots &middot; Includes Bento lifetime for your whole team
              </p>
            </div>

            {/* ── $999 Complete Overhaul Tier ── */}
            <div className="rounded-2xl bg-card p-8 flex flex-col relative overflow-hidden bg-gradient-to-b from-violet-50/50 to-transparent dark:from-violet-950/20 dark:to-transparent transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/20 hover:-translate-y-1" style={{ border: "2px solid transparent", backgroundClip: "padding-box" }}>
              {/* Gradient border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-400 via-purple-400 to-fuchsia-400 dark:from-violet-500 dark:via-purple-500 dark:to-fuchsia-500" style={{ zIndex: -1, margin: "-2px" }} />
              {/* Best Value badge */}
              <div className="absolute -right-0 top-6">
                <div className="bg-violet-600 text-white text-xs font-bold px-4 py-1.5 rounded-l-full shadow-lg">
                  Best Value
                </div>
              </div>

              {/* Urgency badge */}
              <div className="absolute -right-0 top-16">
                <div className="bg-red-600 text-white text-xs font-bold px-4 py-1.5 rounded-l-full shadow-lg animate-pulse">
                  Only 5 spots
                </div>
              </div>

              <div className="mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 dark:bg-violet-900/30 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300 mb-3">
                  <Crown className="h-3 w-3" />
                  Premium
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">$999</span>
                  <span className="text-muted-foreground text-sm">one-time</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Personal + business, everything included. The full financial reset.
                </p>
              </div>

              <ul className="space-y-3 mb-6 flex-1">
                {overhaulFeatures.map((f) => (
                  <li key={f.text} className="flex items-start gap-2.5 text-sm">
                    <span className="text-violet-500 mt-0.5 shrink-0">{f.icon}</span>
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>

              {/* Guarantee highlight */}
              <div className="rounded-lg bg-violet-50 dark:bg-violet-950/20 border border-violet-200 dark:border-violet-800 p-4 mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <span className="text-sm font-bold text-violet-800 dark:text-violet-200">
                    $5,000+ Savings Guarantee
                  </span>
                </div>
                <p className="text-xs text-violet-700 dark:text-violet-300">
                  If we don&apos;t identify at least $5,000 in combined savings, you get a full refund — no questions asked.
                </p>
              </div>

              <a
                href={OVERHAUL_LINK}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-base font-bold text-white shadow-lg hover:from-violet-700 hover:to-purple-700 transition-all hover:scale-[1.01] active:scale-[0.98] w-full"
              >
                Get Complete Overhaul — $999
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="text-xs text-muted-foreground text-center mt-3">
                Only 5 spots &middot; 12 months Family Plan included ($588 value)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROI Section ── */}
      <section className="py-16 bg-emerald-50/50 dark:bg-emerald-950/10 border-y">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl mb-4">
              The Math Is Simple
            </h2>
            <div className="grid gap-6 sm:grid-cols-3 mt-8">
              <div className="rounded-xl bg-background border p-6">
                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                  $847
                </div>
                <div className="text-sm text-muted-foreground">
                  Average annual savings per Bento user
                </div>
              </div>
              <div className="rounded-xl bg-background border p-6 ring-2 ring-red-400 ring-offset-2">
                <div className="text-3xl font-bold text-primary mb-1">$9</div>
                <div className="text-sm text-muted-foreground">
                  One-time flash sale price{" "}
                  <span className="line-through text-muted-foreground/50">
                    $228/year
                  </span>
                </div>
              </div>
              <div className="rounded-xl bg-background border p-6">
                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                  2 weeks
                </div>
                <div className="text-sm text-muted-foreground">
                  Until you&apos;re in profit — forever
                </div>
              </div>
            </div>
            <p className="text-lg text-muted-foreground mt-8">
              The average Bento user saves $847/year. You pay $9 once. After
              about 2 weeks, you&apos;re in profit forever. Or go with the
              $99 audit and I&apos;ll guarantee $500+ in savings on day one.
            </p>
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Everything included, forever
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              One payment unlocks the full Bento Consumer plan — every feature,
              every future update, zero recurring fees.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border bg-card p-6 hover:shadow-lg hover:border-emerald-200 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-sm mb-2">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              What lifetime members say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don&apos;t take our word for it. Here&apos;s what early lifetime
              buyers are saying.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border bg-card p-6 flex flex-col hover:shadow-lg hover:border-amber-200 hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <blockquote className="text-sm text-muted-foreground flex-1 mb-4 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Frequently asked questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about the Bento lifetime deal.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 max-w-4xl mx-auto">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border bg-card p-6 hover:shadow-md hover:border-border/80 transition-all duration-200"
              >
                <h3 className="font-semibold text-sm mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Money-Back Guarantee ── */}
      <section className="py-16 bg-muted/30 border-y">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 mb-6">
              <ShieldCheck className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl mb-4">
              30-Day Money-Back Guarantee
            </h2>
            <p className="text-lg text-muted-foreground">
              $9 DIY: if Bento doesn&apos;t save you $500 in your first year,
              we&apos;ll refund you $18 — double your money back. $99 Audit: if
              I don&apos;t find $500+ in savings, you get a full refund. Either
              way, there&apos;s zero risk.
            </p>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl mb-4">
            One weekend. Four ways to save.
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            From $9 DIY to a $999 complete financial overhaul — pick the level that fits. Every option ends Sunday at midnight. Zero risk on all tiers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
            <a
              href={STRIPE_LINK}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-bold text-primary shadow-xl hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              $9 DIY
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PREMIUM_LINK}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl hover:bg-amber-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              $99 Audit
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={BUSINESS_LINK}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl hover:bg-indigo-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              $499 Business
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={OVERHAUL_LINK}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl hover:from-violet-600 hover:to-purple-700 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              $999 Overhaul
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <p className="text-sm text-primary-foreground/60 mt-4">
            Secure checkout via Stripe &middot; Instant account activation
          </p>
        </div>
      </section>

      {/* ── Footer note ── */}
      <div className="bg-background border-t py-6">
        <div className="container text-center">
          <p className="text-xs text-muted-foreground">
            Questions about the lifetime deal?{" "}
            <Link
              href="/support"
              className="text-emerald-600 hover:underline dark:text-emerald-400"
            >
              Contact our team
            </Link>{" "}
            — we&apos;re happy to help. &copy; {new Date().getFullYear()} Bento.
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
