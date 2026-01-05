import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog - Insights on Research, Career & Technology",
  description: "Expert insights on academic research, career development, and technology innovation from LoraTech Solutions.",
};

export default function BlogPage() {
  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
            Blog
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
            Expert insights on academic research, career development, and technology innovation.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          {/* Featured Post */}
          {featuredPost && (
            <div className="mb-16">
              <h2 className="mb-6 text-2xl font-bold text-[var(--text-primary)]">Featured Article</h2>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="card group grid overflow-hidden md:grid-cols-2 md:gap-0 md:p-0"
              >
                <div className="relative aspect-video overflow-hidden bg-gray-200 dark:bg-gray-800 md:aspect-auto">
                  <div className="flex h-full items-center justify-center text-6xl">📚</div>
                </div>
                <div className="p-8">
                  <div className="mb-3 flex items-center gap-3 text-sm text-[var(--text-tertiary)]">
                    <span className="rounded-full bg-brand-primary px-3 py-1 text-xs font-semibold text-white">
                      {featuredPost.category}
                    </span>
                    <time>{new Date(featuredPost.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-[var(--text-primary)] group-hover:text-brand-primary">
                    {featuredPost.title}
                  </h3>
                  <p className="mt-3 text-[var(--text-secondary)]">{featuredPost.description}</p>
                  <div className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-primary">
                    Read Article
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                      <path d="M6 3l5 5-5 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* All Posts Grid */}
          <div>
            <h2 className="mb-6 text-2xl font-bold text-[var(--text-primary)]">All Articles</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {regularPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="card group flex flex-col">
                  <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800">
                    <div className="flex h-full items-center justify-center text-5xl">
                      {post.category === "Research" ? "🔬" : post.category === "Career Development" ? "💼" : "🚀"}
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center gap-3 text-sm text-[var(--text-tertiary)]">
                    <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
                      {post.category}
                    </span>
                    <time>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</time>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-semibold text-[var(--text-primary)] group-hover:text-brand-primary">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{post.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--bg-secondary)] px-2 py-1 text-xs text-[var(--text-tertiary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
                      Read More
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                        <path d="M6 3l5 5-5 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
