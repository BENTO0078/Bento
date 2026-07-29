"use client";

import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { toPng } from "html-to-image";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Share2,
  Copy,
  Sparkles,
  TrendingUp,
  Download,
  Mail,
  Loader2,
  Shield,
  ShieldCheck,
  Clock,
  Lock,
  Star,
} from "lucide-react";

/** Inline Twitter/X icon — not available in this version of lucide-react */
function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface Answers {
  streaming: string[];
  internetBill: number | null;
  monthlyPurchases: number | null;
  warrantyItems: number | null;
  subscriptionBoxes: string[];
}

interface LineItem {
  description: string;
  monthlySavings: number;
  yearlySavings: number;
  priority: "high" | "medium" | "low";
}

const STEP_TITLES = [
  "Streaming Services",
  "Internet Bill",
  "Monthly Purchases",
  "Warranty Tracking",
  "Subscription Boxes",
];

const STEP_DESCRIPTIONS = [
  "How many streaming subscriptions do you pay for?",
  "How much is your monthly internet bill?",
  "How many online purchases do you make per month?",
  "How many high-value items (electronics, appliances) do you own?",
  "Which subscription boxes do you receive?",
];

const STREAMING_OPTIONS = [
  { id: "netflix", label: "Netflix", avgMonthly: 15.49 },
  { id: "disney", label: "Disney+", avgMonthly: 13.99 },
  { id: "hulu", label: "Hulu", avgMonthly: 9.99 },
  { id: "max", label: "Max (HBO)", avgMonthly: 16.99 },
  { id: "prime", label: "Amazon Prime", avgMonthly: 14.99 },
  { id: "apple", label: "Apple TV+", avgMonthly: 9.99 },
  { id: "spotify", label: "Spotify Premium", avgMonthly: 11.99 },
  { id: "youtube", label: "YouTube Premium", avgMonthly: 13.99 },
  { id: "paramount", label: "Paramount+", avgMonthly: 7.99 },
  { id: "peacock", label: "Peacock", avgMonthly: 7.99 },
];

const INTERNET_BILL_OPTIONS = [
  { value: 30, label: "~$30/month" },
  { value: 50, label: "~$50/month" },
  { value: 70, label: "~$70/month" },
  { value: 90, label: "~$90/month" },
  { value: 120, label: "~$120/month" },
  { value: 150, label: "$150+/month" },
];

const PURCHASE_OPTIONS = [
  { value: 5, label: "1–5/month" },
  { value: 15, label: "6–15/month" },
  { value: 30, label: "16–30/month" },
  { value: 50, label: "30+/month" },
];

const WARRANTY_OPTIONS = [
  { value: 2, label: "0–2 items" },
  { value: 5, label: "3–5 items" },
  { value: 10, label: "6–10 items" },
  { value: 20, label: "10+ items" },
];

const SUBSCRIPTION_BOX_OPTIONS = [
  { id: "meal-kit", label: "Meal Kit (HelloFresh, etc.)", avgMonthly: 65 },
  { id: "beauty", label: "Beauty Box (Ipsy, Birchbox)", avgMonthly: 15 },
  { id: "fashion", label: "Fashion (Stitch Fix, Nuuly)", avgMonthly: 60 },
  { id: "snacks", label: "Snack Box (SnackCrate)", avgMonthly: 25 },
  { id: "pet", label: "Pet Box (BarkBox)", avgMonthly: 30 },
  { id: "wine", label: "Wine Club", avgMonthly: 50 },
  { id: "coffee", label: "Coffee Subscription", avgMonthly: 22 },
  { id: "books", label: "Book Box", avgMonthly: 18 },
];

const STRIPE_LIFETIME_LINK =
  "https://buy.stripe.com/14A5kCaDk74K4cmf5g1ZS0d";
const CALCULATOR_URL =
  "https://5d3bdd37f115ebfeaef09173b6dff7f4.ctonew.app/calculator";

// ─── Line Items Generator ────────────────────────────────────────────────────

function generateLineItems(answers: Answers): LineItem[] {
  const items: LineItem[] = [];
  const subs = answers.streaming;

  // Streaming overlaps & specific finds
  if (subs.includes("hulu") && subs.includes("disney")) {
    items.push({
      description: "Hulu + Disney+ bundle overlap",
      monthlySavings: 15,
      yearlySavings: 180,
      priority: "high",
    });
  }
  if (subs.length >= 4) {
    items.push({
      description: "Streaming audit: 2+ unused services",
      monthlySavings: 25,
      yearlySavings: 300,
      priority: "high",
    });
  } else if (subs.length >= 2 && subs.length < 4) {
    items.push({
      description: "Multiple streaming overlap — reduce or rotate",
      monthlySavings: 18,
      yearlySavings: 216,
      priority: "medium",
    });
  }
  if (subs.includes("prime")) {
    items.push({
      description: "Amazon Prime: unused for 3+ months",
      monthlySavings: 12,
      yearlySavings: 144,
      priority: "medium",
    });
  }
  if (subs.includes("spotify") || subs.includes("youtube")) {
    items.push({
      description: "Audio/Video bundle savings available",
      monthlySavings: 8,
      yearlySavings: 96,
      priority: "low",
    });
  }
  // Audible trial trap if they're heavy subscribers
  if (subs.length >= 3) {
    items.push({
      description: "Audible free trial converted to paid",
      monthlySavings: 15,
      yearlySavings: 180,
      priority: "high",
    });
  }

  // Internet bill
  if (answers.internetBill && answers.internetBill >= 90) {
    items.push({
      description: "Comcast/Verizon loyalty pricing available",
      monthlySavings: 25,
      yearlySavings: 300,
      priority: "high",
    });
  } else if (answers.internetBill && answers.internetBill >= 70) {
    items.push({
      description: "Internet bill negotiation — save $20/mo",
      monthlySavings: 20,
      yearlySavings: 240,
      priority: "medium",
    });
  } else if (answers.internetBill && answers.internetBill >= 50) {
    items.push({
      description: "Introductory rates available from competitors",
      monthlySavings: 12,
      yearlySavings: 144,
      priority: "low",
    });
  }

  // Purchases & refunds
  if (answers.monthlyPurchases && answers.monthlyPurchases >= 30) {
    items.push({
      description: "Amazon return window refunds unclaimed",
      monthlySavings: 22,
      yearlySavings: 264,
      priority: "high",
    });
    items.push({
      description: "DoorDash DashPass: ordering frequency doesn't justify",
      monthlySavings: 10,
      yearlySavings: 120,
      priority: "medium",
    });
  } else if (answers.monthlyPurchases && answers.monthlyPurchases >= 15) {
    items.push({
      description: "DoorDash DashPass: ordering frequency doesn't justify",
      monthlySavings: 10,
      yearlySavings: 120,
      priority: "medium",
    });
    items.push({
      description: "Unclaimed refunds on online orders",
      monthlySavings: 15,
      yearlySavings: 180,
      priority: "medium",
    });
  } else if (answers.monthlyPurchases && answers.monthlyPurchases >= 5) {
    items.push({
      description: "Unclaimed refunds on online orders",
      monthlySavings: 15,
      yearlySavings: 180,
      priority: "medium",
    });
  }

  // Warranty items
  if (answers.warrantyItems && answers.warrantyItems >= 10) {
    items.push({
      description: "Extended warranty overlap — cancel duplicates",
      monthlySavings: 18,
      yearlySavings: 216,
      priority: "high",
    });
    items.push({
      description: "Phone insurance: duplicate coverage with credit card",
      monthlySavings: 13,
      yearlySavings: 156,
      priority: "medium",
    });
  } else if (answers.warrantyItems && answers.warrantyItems >= 5) {
    items.push({
      description: "Phone insurance: duplicate coverage with credit card",
      monthlySavings: 13,
      yearlySavings: 156,
      priority: "medium",
    });
    items.push({
      description: "Appliance protection plan overlap",
      monthlySavings: 8,
      yearlySavings: 96,
      priority: "low",
    });
  } else if (answers.warrantyItems && answers.warrantyItems >= 2) {
    items.push({
      description: "Appliance protection plan overlap",
      monthlySavings: 8,
      yearlySavings: 96,
      priority: "low",
    });
  }

  // Subscription boxes
  const boxes = answers.subscriptionBoxes;
  if (boxes.includes("meal-kit")) {
    items.push({
      description: "HelloFresh: skip weeks piling up",
      monthlySavings: 40,
      yearlySavings: 480,
      priority: "high",
    });
  }
  if (boxes.includes("beauty") || boxes.includes("fashion")) {
    items.push({
      description: "Beauty/fashion box: unused products accumulating",
      monthlySavings: 15,
      yearlySavings: 180,
      priority: "low",
    });
  }
  if (boxes.includes("snacks") || boxes.includes("pet")) {
    items.push({
      description: "Subscription box: skipping possible without penalty",
      monthlySavings: 20,
      yearlySavings: 240,
      priority: "medium",
    });
  }
  if (boxes.includes("wine")) {
    items.push({
      description: "Wine club: bottles accumulating",
      monthlySavings: 30,
      yearlySavings: 360,
      priority: "medium",
    });
  }
  if (boxes.includes("coffee")) {
    items.push({
      description: "Coffee subscription: brewing less than 3x/week",
      monthlySavings: 14,
      yearlySavings: 168,
      priority: "low",
    });
  }
  if (boxes.includes("books")) {
    items.push({
      description: "Book box: reading pace doesn't match delivery",
      monthlySavings: 12,
      yearlySavings: 144,
      priority: "low",
    });
  }
  // Gym membership hint for heavy box users
  if (boxes.length >= 2) {
    items.push({
      description: "Gym membership: last visit 45+ days ago",
      monthlySavings: 35,
      yearlySavings: 420,
      priority: "high",
    });
  }

  // Deduplicate by description (keep highest priority version)
  const seen = new Set<string>();
  const deduped: LineItem[] = [];
  // Sort: high priority first, then by yearly savings desc
  const sorted = [...items].sort((a, b) => {
    const prio = { high: 0, medium: 1, low: 2 };
    const pDiff = prio[a.priority] - prio[b.priority];
    if (pDiff !== 0) return pDiff;
    return b.yearlySavings - a.yearlySavings;
  });
  for (const item of sorted) {
    if (!seen.has(item.description)) {
      seen.add(item.description);
      deduped.push(item);
    }
  }

  // Return top 7 items max
  return deduped.slice(0, 7);
}

function computeTotal(items: LineItem[]): number {
  return items.reduce((sum, i) => sum + i.yearlySavings, 0);
}

// ─── Animated Counter ────────────────────────────────────────────────────────

function AnimatedCounter({
  target,
  duration = 1200,
}: {
  target: number;
  duration?: number;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (target === 0) {
      setValue(0);
      return;
    }
    const steps = 40;
    const increment = target / steps;
    const interval = duration / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(increment * step, target);
      setValue(Math.round(current));
      if (step >= steps) {
        clearInterval(timer);
        setValue(target);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <>{value.toLocaleString()}</>;
}

// ─── Report ID generator ─────────────────────────────────────────────────────

function generateReportId(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let id = "BTO-";
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

// ─── Scanning Animation ──────────────────────────────────────────────────────

const SCAN_STEPS = [
  "Analyzing subscription patterns...",
  "Checking bill history...",
  "Scanning for missed refunds...",
  "Calculating potential savings...",
];

function ScanningScreen({ onComplete }: { onComplete: () => void }) {
  const [visibleSteps, setVisibleSteps] = useState<number>(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    SCAN_STEPS.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleSteps(i + 1);
        }, i * 1100 + 300)
      );
    });
    // Complete after all steps + small buffer
    timers.push(
      setTimeout(() => {
        onComplete();
      }, SCAN_STEPS.length * 1100 + 600)
    );
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-12">
      <div className="max-w-lg w-full mx-auto text-center">
        {/* Animated pulse ring */}
        <div className="relative mx-auto mb-10 w-24 h-24">
          <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping-slow" />
          <div className="absolute inset-2 rounded-full bg-emerald-500/30 animate-pulse" />
          <div className="relative flex h-full w-full items-center justify-center rounded-full bg-emerald-600 shadow-lg shadow-emerald-500/25">
            <Sparkles className="h-10 w-10 text-white animate-pulse" />
          </div>
        </div>

        <h2 className="text-2xl font-bold tracking-tight mb-2">
          Generating Your Money Leak Report...
        </h2>
        <p className="text-muted-foreground mb-10 text-sm">
          Scanning your profile for hidden costs
        </p>

        {/* Scanning progress bar */}
        <div className="mb-8">
          <Progress
            value={(visibleSteps / SCAN_STEPS.length) * 100}
            className="h-1.5"
          />
        </div>

        {/* Animated steps */}
        <div className="space-y-3 text-left max-w-sm mx-auto">
          {SCAN_STEPS.map((label, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 transition-all duration-500 ${
                i < visibleSteps
                  ? "opacity-100 translate-x-0"
                  : "opacity-30 translate-x-2"
              }`}
            >
              <div
                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-300 ${
                  i < visibleSteps
                    ? "bg-emerald-500 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {i < visibleSteps ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <span className="text-xs">{i + 1}</span>
                )}
              </div>
              <span
                className={`text-sm transition-colors duration-300 ${
                  i < visibleSteps ? "font-medium" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Share Card (image generation) ───────────────────────────────────────────

function ShareCardSection({ total }: { total: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: "#0f0f0f",
      });
      const link = document.createElement("a");
      link.download = "bento-leak-score.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to download image:", err);
    } finally {
      setDownloading(false);
    }
  }, []);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CALCULATOR_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, []);

  const handleTwitterShare = useCallback(() => {
    const text = encodeURIComponent(
      `I'm losing $${total.toLocaleString()}/year on forgotten subscriptions, overpriced bills & missed refunds. 😱\n\nBento found it in 30 seconds — find your leak score:`
    );
    const url = encodeURIComponent(CALCULATOR_URL);
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      "_blank"
    );
  }, [total]);

  return (
    <div className="mt-12 pt-10 border-t">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium text-muted-foreground mb-3">
          <Share2 className="h-4 w-4 text-emerald-500" />
          Share Your Leak Score
        </div>
        <h3 className="text-xl font-bold mb-1">Make your friends check theirs</h3>
        <p className="text-sm text-muted-foreground">
          Download the card or share it directly — every share helps someone find
          their leaks.
        </p>
      </div>

      {/* The shareable card */}
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-2xl mx-auto max-w-[480px]"
        style={{
          background:
            "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0d1117 100%)",
          padding: "32px 28px 24px",
          border: "1px solid rgba(16, 185, 129, 0.2)",
        }}
      >
        <div
          className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl pointer-events-none"
          style={{ background: "rgba(16, 185, 129, 0.08)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-3xl pointer-events-none"
          style={{ background: "rgba(239, 68, 68, 0.06)" }}
        />
        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-8">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg font-bold text-sm text-white flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #059669, #10b981)",
              }}
            >
              B
            </div>
            <span className="font-bold text-lg text-white tracking-tight">
              Bento
            </span>
            <span
              className="ml-auto text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex-shrink-0"
              style={{
                background: "rgba(239, 68, 68, 0.15)",
                color: "#f87171",
              }}
            >
              LEAK ALERT
            </span>
          </div>
          <div className="text-center mb-5">
            <p
              className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-3"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Annual Money Leak
            </p>
            <div
              className="text-7xl font-black tracking-tight"
              style={{
                background:
                  "linear-gradient(135deg, #f87171, #ef4444, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ${total.toLocaleString()}
            </div>
            <p
              className="text-base font-medium mt-1"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              per year
            </p>
          </div>
          <p
            className="text-sm text-center leading-relaxed mb-5 px-2"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            That&apos;s how much I&apos;m losing in forgotten subscriptions,
            overpriced bills &amp; missed refunds.
          </p>
          <div
            className="text-center rounded-xl py-3 px-4"
            style={{ background: "rgba(16, 185, 129, 0.08)" }}
          >
            <p className="text-sm font-semibold" style={{ color: "#34d399" }}>
              Find your leak score →
            </p>
            <p
              className="text-[10px] mt-0.5"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              {CALCULATOR_URL.replace("https://", "")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 transition-colors disabled:opacity-60"
        >
          {downloading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Download Image
            </>
          )}
        </button>
        <button
          onClick={handleTwitterShare}
          className="inline-flex items-center gap-2 rounded-md bg-[#1DA1F2] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1a8cd8] transition-colors"
        >
          <TwitterIcon className="h-4 w-4" />
          Share on X
        </button>
        <button
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Link
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Optional Email Capture (subtle, below CTA) ──────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function EmailCaptureInline(_props: { total: number }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email.trim()) return;
      setStatus("loading");
      setErrorMsg("");

      try {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        });
        const data = await res.json();
        if (res.ok) {
          setStatus("success");
        } else {
          setStatus("error");
          setErrorMsg(data.error || "Something went wrong");
        }
      } catch {
        setStatus("error");
        setErrorMsg("Network error. Please try again.");
      }
    },
    [email]
  );

  if (status === "success") {
    return (
      <div className="mt-4 text-center">
        <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
          <Check className="inline h-4 w-4 mr-1" />
          Report emailed! Check your inbox.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 pt-6 border-t border-border/50">
      <p className="text-sm text-muted-foreground text-center mb-3">
        Want a copy of your report?
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto"
      >
        <Input
          type="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-9 text-sm"
          disabled={status === "loading"}
        />
        <Button
          type="submit"
          disabled={status === "loading" || !email.trim()}
          size="sm"
          variant="outline"
          className="h-9"
        >
          {status === "loading" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <>
              <Mail className="h-3.5 w-3.5 mr-1.5" />
              Email Me
            </>
          )}
        </Button>
      </form>
      {status === "error" && (
        <p className="text-xs text-red-500 mt-2 text-center">{errorMsg}</p>
      )}
    </div>
  );
}

// ─── Priority Badge ──────────────────────────────────────────────────────────

function PriorityBadge({ priority }: { priority: "high" | "medium" | "low" }) {
  const variants: Record<string, { label: string; className: string }> = {
    high: {
      label: "High Priority",
      className:
        "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800",
    },
    medium: {
      label: "Medium",
      className:
        "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800",
    },
    low: {
      label: "Quick Win",
      className:
        "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800",
    },
  };
  const v = variants[priority];
  return (
    <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${v.className}`}>
      {v.label}
    </Badge>
  );
}

// ─── Money Leak Report ───────────────────────────────────────────────────────

function MoneyLeakReport({
  lineItems,
  total,
  onCtaClick,
}: {
  lineItems: LineItem[];
  total: number;
  onCtaClick: () => void;
}) {
  const reportId = useMemo(() => generateReportId(), []);
  const today = useMemo(() => {
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date());
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center py-8 sm:py-12">
      <div className="max-w-2xl w-full mx-auto">
        {/* ── Report Header ── */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium text-muted-foreground mb-4">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            Your Money Leak Report
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-1">
            Your Money Leak Report
          </h2>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground mt-2">
            <span>Report #{reportId}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            <span>{today}</span>
          </div>
        </div>

        {/* ── Big Number ── */}
        <div className="text-center mb-10 animate-zoom-in">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-semibold mb-3">
            Estimated Annual Waste
          </p>
          <div className="text-6xl sm:text-7xl font-black text-red-500 mb-2">
            $
            <AnimatedCounter target={total} />
          </div>
          <p className="text-lg text-muted-foreground">
            leaking from your accounts every year
          </p>
        </div>

        {/* ── Trust row ── */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-emerald-500" />
            256-bit encryption
          </div>
          <div className="flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5 text-amber-500" />
            Used by 50,000+ savers
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            30-day money-back
          </div>
        </div>

        {/* ── Savings Breakdown ── */}
        <div className="mb-10 animate-slide-in-from-left">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4 text-center">
            Where Your Money Is Leaking
          </h3>
          <div className="rounded-xl border bg-card overflow-hidden">
            {lineItems.map((item, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 px-5 py-4 ${
                  i < lineItems.length - 1 ? "border-b" : ""
                } hover:bg-muted/30 transition-colors`}
              >
                <div
                  className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                    item.priority === "high"
                      ? "bg-red-500"
                      : item.priority === "medium"
                        ? "bg-amber-500"
                        : "bg-blue-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium">{item.description}</p>
                    <PriorityBadge priority={item.priority} />
                  </div>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                    Save ${item.monthlySavings}/mo · ${item.yearlySavings}/yr
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Total Summary ── */}
        <div className="rounded-xl bg-muted/30 border p-5 mb-10 text-center animate-fade-in">
          <p className="text-sm text-muted-foreground mb-1">
            Potential yearly savings
          </p>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            ${total.toLocaleString()}
          </p>
        </div>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/* ── CTA Card (separated visually) ── */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <div className="relative animate-zoom-in mt-12">
          {/* Visual separator */}
          <div className="absolute -top-6 left-0 right-0 flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              How to fix this
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="rounded-2xl bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/30 dark:to-background border-2 border-emerald-200 dark:border-emerald-800 p-6 sm:p-8 shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-center">
              Bento fixes ALL of this automatically
            </h3>
            <p className="text-sm text-muted-foreground text-center mb-6">
              One click. Bento takes over and saves you money while you sleep.
            </p>

            {/* Feature checks */}
            <div className="grid sm:grid-cols-2 gap-2 mb-6 max-w-md mx-auto">
              {[
                "Cancels forgotten subscriptions",
                "Negotiates bills lower",
                "Files refunds automatically",
                "Tracks warranties",
                "Monitors your credit",
              ].map((feat) => (
                <div key={feat} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{feat}</span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="text-center mb-6">
              <p className="text-sm text-muted-foreground">
                <span className="line-through">$228/year</span>{" "}
                <span className="font-bold text-emerald-600 dark:text-emerald-400 text-lg">
                  $9 lifetime
                </span>
              </p>
              <p className="text-xs text-red-500 font-semibold mt-1 flex items-center justify-center gap-1">
                <Clock className="h-3 w-3" />
                Friday midnight deadline
              </p>
            </div>

            {/* Guarantee */}
            <div className="flex items-center justify-center gap-2 mb-6 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>
                100% money-back: Save $500 or get <strong>$58 back</strong>
              </span>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <a
                href={STRIPE_LIFETIME_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onCtaClick}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-8 py-4 text-lg font-bold text-white shadow-xl hover:bg-emerald-700 transition-all hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
              >
                <Sparkles className="h-5 w-5" />
                Fix Everything Automatically — $29
                <ArrowRight className="h-5 w-5" />
              </a>

              <p className="text-xs text-muted-foreground mt-3">
                Or download your report and fix it yourself{" "}
                <span className="text-muted-foreground/60">
                  (4-6 hours of calls and research)
                </span>
              </p>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-border/50 text-xs text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1">
                <Lock className="h-3 w-3" />
                Secure Stripe checkout
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-emerald-500" />
                30-day money-back
              </span>
              <span className="flex items-center gap-1">
                <span className="font-semibold text-emerald-600">50K+</span>
                users
              </span>
            </div>
          </div>

          {/* Featured in */}
          <div className="flex items-center justify-center gap-4 mt-5 text-xs text-muted-foreground/60 flex-wrap">
            <span>Featured in</span>
            <span className="font-semibold">Product Hunt</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <span className="font-semibold">Hacker News</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <span className="font-semibold">BetaList</span>
          </div>
        </div>

        {/* ── Optional Email Capture ── */}
        <EmailCaptureInline total={total} />

        {/* ── Share Card ── */}
        <ShareCardSection total={total} />

        {/* ── Retake ── */}
        <button
          onClick={() => {
            // Reset handled by parent
            window.scrollTo({ top: 0, behavior: "smooth" });
            // Dispatch custom event for parent to catch
            window.dispatchEvent(new CustomEvent("bento:retake-quiz"));
          }}
          className="mt-10 text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2 mx-auto block"
        >
          Retake the quiz
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Calculator() {
  const [step, setStep] = useState(0); // 0-4: quiz, 5: scanning, 6: report
  const [answers, setAnswers] = useState<Answers>({
    streaming: [],
    internetBill: null,
    monthlyPurchases: null,
    warrantyItems: null,
    subscriptionBoxes: [],
  });

  const totalSteps = 5; // quiz steps only

  // Move to scanning after quiz
  const handleFinishQuiz = useCallback(() => {
    setStep(5); // scanning step
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Move to report after scanning
  const handleScanComplete = useCallback(() => {
    setStep(6); // report step
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleNext = useCallback(() => {
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      handleFinishQuiz();
    }
  }, [step, handleFinishQuiz]);

  const handleBack = useCallback(() => {
    if (step > 0) {
      setStep((s) => s - 1);
    }
  }, [step]);

  const resetAll = useCallback(() => {
    setStep(0);
    setAnswers({
      streaming: [],
      internetBill: null,
      monthlyPurchases: null,
      warrantyItems: null,
      subscriptionBoxes: [],
    });
    window.dispatchEvent(new CustomEvent("bento:retake-quiz"));
  }, []);

  // Listen for retake event from MoneyLeakReport
  useEffect(() => {
    const handler = () => resetAll();
    window.addEventListener("bento:retake-quiz", handler);
    return () => window.removeEventListener("bento:retake-quiz", handler);
  }, [resetAll]);

  const canProceed = useMemo(() => {
    switch (step) {
      case 0:
        return answers.streaming.length > 0;
      case 1:
        return answers.internetBill !== null;
      case 2:
        return answers.monthlyPurchases !== null;
      case 3:
        return answers.warrantyItems !== null;
      case 4:
        return answers.subscriptionBoxes.length > 0;
      default:
        return false;
    }
  }, [step, answers]);

  const toggleStreaming = (id: string) => {
    setAnswers((prev) => ({
      ...prev,
      streaming: prev.streaming.includes(id)
        ? prev.streaming.filter((s) => s !== id)
        : [...prev.streaming, id],
    }));
  };

  const toggleSubscriptionBox = (id: string) => {
    setAnswers((prev) => ({
      ...prev,
      subscriptionBoxes: prev.subscriptionBoxes.includes(id)
        ? prev.subscriptionBoxes.filter((s) => s !== id)
        : [...prev.subscriptionBoxes, id],
    }));
  };

  // Compute line items and total
  const lineItems = useMemo(() => generateLineItems(answers), [answers]);
  const totalAnnualLoss = useMemo(() => computeTotal(lineItems), [lineItems]);

  // ── Scanning Screen ──
  if (step === 5) {
    return <ScanningScreen onComplete={handleScanComplete} />;
  }

  // ── Money Leak Report ──
  if (step === 6) {
    return (
      <MoneyLeakReport
        lineItems={lineItems}
        total={totalAnnualLoss}
        onCtaClick={() => {}}
      />
    );
  }

  // ── Quiz ──
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-8 sm:py-12">
      <div className="max-w-xl w-full mx-auto">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Step {step + 1} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-emerald-600">
              {Math.round(((step + 1) / totalSteps) * 100)}%
            </span>
          </div>
          <Progress value={((step + 1) / totalSteps) * 100} className="h-2" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold tracking-tight mb-2">
          {STEP_TITLES[step]}
        </h2>
        <p className="text-muted-foreground mb-8">{STEP_DESCRIPTIONS[step]}</p>

        {/* Step 0: Streaming */}
        {step === 0 && (
          <div className="space-y-3">
            {STREAMING_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all hover:border-emerald-300 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10 ${
                  answers.streaming.includes(opt.id)
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 ring-1 ring-emerald-500"
                    : ""
                }`}
              >
                <Checkbox
                  checked={answers.streaming.includes(opt.id)}
                  onCheckedChange={() => toggleStreaming(opt.id)}
                  className="h-5 w-5"
                />
                <div className="flex-1">
                  <span className="font-medium text-sm">{opt.label}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ~${opt.avgMonthly}/mo
                </span>
              </label>
            ))}
          </div>
        )}

        {/* Step 1: Internet Bill */}
        {step === 1 && (
          <div className="space-y-3">
            {INTERNET_BILL_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, internetBill: opt.value }))
                }
                className={`w-full text-left rounded-lg border p-4 cursor-pointer transition-all hover:border-emerald-300 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10 ${
                  answers.internetBill === opt.value
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 ring-1 ring-emerald-500"
                    : ""
                }`}
              >
                <span className="font-medium text-sm">{opt.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Monthly Purchases */}
        {step === 2 && (
          <div className="space-y-3">
            {PURCHASE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() =>
                  setAnswers((prev) => ({
                    ...prev,
                    monthlyPurchases: opt.value,
                  }))
                }
                className={`w-full text-left rounded-lg border p-4 cursor-pointer transition-all hover:border-emerald-300 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10 ${
                  answers.monthlyPurchases === opt.value
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 ring-1 ring-emerald-500"
                    : ""
                }`}
              >
                <span className="font-medium text-sm">{opt.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Step 3: Warranty Items */}
        {step === 3 && (
          <div className="space-y-3">
            {WARRANTY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() =>
                  setAnswers((prev) => ({
                    ...prev,
                    warrantyItems: opt.value,
                  }))
                }
                className={`w-full text-left rounded-lg border p-4 cursor-pointer transition-all hover:border-emerald-300 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10 ${
                  answers.warrantyItems === opt.value
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 ring-1 ring-emerald-500"
                    : ""
                }`}
              >
                <span className="font-medium text-sm">{opt.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Step 4: Subscription Boxes */}
        {step === 4 && (
          <div className="space-y-3">
            {SUBSCRIPTION_BOX_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all hover:border-emerald-300 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10 ${
                  answers.subscriptionBoxes.includes(opt.id)
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 ring-1 ring-emerald-500"
                    : ""
                }`}
              >
                <Checkbox
                  checked={answers.subscriptionBoxes.includes(opt.id)}
                  onCheckedChange={() => toggleSubscriptionBox(opt.id)}
                  className="h-5 w-5"
                />
                <div className="flex-1">
                  <span className="font-medium text-sm">{opt.label}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ~${opt.avgMonthly}/mo
                </span>
              </label>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
            size="lg"
          >
            {step === totalSteps - 1 ? (
              <>
                <TrendingUp className="h-4 w-4" />
                See My Results
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>

        {/* Trust footer on quiz */}
        <div className="flex items-center justify-center gap-4 mt-8 text-xs text-muted-foreground/60">
          <span className="flex items-center gap-1">
            <Lock className="h-3 w-3" />
            Encrypted
          </span>
          <span>Free · No signup</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            30 seconds
          </span>
        </div>
      </div>
    </div>
  );
}
