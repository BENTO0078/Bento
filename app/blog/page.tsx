import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "./data";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — Bento",
  description: "Tips, scripts, and strategies to save money on subscriptions, bills, and everyday expenses.",
};

export default function BlogPage() {
  return (
    <div className="container py-16 max-w-4xl">
      <h1 className="text-4xl font-bold tracking-tight mb-4">Bento Blog</h1>
      <p className="text-lg text-muted-foreground mb-12">
        Tips, scripts, and strategies to save money on subscriptions, bills, and everyday expenses.
      </p>
      <div className="grid gap-8">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block rounded-xl border p-6 hover:border-emerald-500/50 transition-colors"
          >
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
              <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>
            <h2 className="text-xl font-semibold mb-2 group-hover:text-emerald-500 transition-colors">
              {post.title}
            </h2>
            <p className="text-muted-foreground mb-4">{post.description}</p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Read more <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
