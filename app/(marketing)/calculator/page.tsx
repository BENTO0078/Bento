import Calculator from "@/components/calculator/calculator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Savings Calculator — See How Much Bento Can Save You",
  description:
    "Find your wasted subscriptions, overpriced bills, and unclaimed refunds in 2 minutes. The average person saves $847/year.",
  openGraph: {
    title: "Free Savings Calculator — Bento",
    description:
      "Find your wasted subscriptions, overpriced bills, and unclaimed refunds in 2 minutes.",
  },
};

export default function CalculatorPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="pt-24 pb-16">
        <Calculator />
      </div>
    </main>
  );
}
