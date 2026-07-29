import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bento — AI Financial Assistant | Save $500-2,000/Year Automatically",
    template: "%s | Bento",
  },
  description:
    "Bento finds forgotten subscriptions, negotiates bills lower, files refunds, and tracks warranties — automatically. Free 2-minute scan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
