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
    slug: "how-to-save-500-dollars-this-month",
    title: "How to Save $500 This Month Without Changing Your Lifestyle",
    description:
      "Practical, painless ways to save $500+ this month through subscription audits, bill negotiation, refund filing, and warranty tracking — without giving up anything you actually enjoy.",
    date: "2026-07-23",
    author: "Bento Team",
    readTime: "10 min read",
    category: "Saving Tips",
  },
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
  {
    slug: "bill-negotiation-scripts-that-work",
    title: "Bill Negotiation Scripts That Actually Work (Internet, Phone, Insurance)",
    description:
      "The exact scripts our team has tested across hundreds of calls — save $40-90/month on internet, cell phone, and insurance bills with these proven negotiation templates.",
    date: "2026-07-19",
    author: "Bento Team",
    readTime: "11 min read",
    category: "Bills & Utilities",
  },
// Old posts without content files removed
];
