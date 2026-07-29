export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  image?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "saas-stack-audit-small-business",
    title: "The SaaS Stack Audit: How Small Businesses Waste $5,000/Year on Software",
    description:
      "Small businesses average 37 SaaS tools, 31% of licenses go unused, and redundant tools bleed thousands. Here's how to audit your stack and stop the waste.",
    date: "2026-07-21",
    author: "Bento Team",
    readTime: "9 min read",
    category: "Subscriptions",
  },
];
