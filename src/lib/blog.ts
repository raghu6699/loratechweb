export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  coverImage: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-transforming-academic-research",
    title: "How AI is Transforming Academic Research in 2026",
    description: "Explore how artificial intelligence is revolutionizing the research process, from literature reviews to data analysis and paper writing.",
    date: "2026-01-02",
    author: "LoraTech Team",
    category: "Research",
    tags: ["AI", "Research", "Technology", "Academia"],
    coverImage: "/blog/ai-research.svg",
    featured: true,
  },
  {
    slug: "building-professional-network-linkedin",
    title: "Building a Professional Network: LinkedIn Strategies for Academics",
    description: "Master the art of professional networking on LinkedIn with strategies specifically designed for academics and researchers.",
    date: "2025-12-28",
    author: "LoraTech Team",
    category: "Career Development",
    tags: ["LinkedIn", "Networking", "Career", "Professional Development"],
    coverImage: "/blog/linkedin-networking.svg",
  },
  {
    slug: "career-transition-academia-to-industry",
    title: "Career Transition: From Academia to Industry",
    description: "A comprehensive guide to successfully transitioning from academic research to industry roles, with practical tips and insights.",
    date: "2025-12-20",
    author: "LoraTech Team",
    category: "Career Development",
    tags: ["Career", "Industry", "Academia", "Transition"],
    coverImage: "/blog/career-transition.svg",
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedPost(): BlogPost | undefined {
  return blogPosts.find((post) => post.featured);
}

export function getRecentPosts(limit: number = 3): BlogPost[] {
  return [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);
}
