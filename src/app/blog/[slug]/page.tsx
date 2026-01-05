import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getRecentPosts } from "@/lib/blog";
import ButtonLink from "@/components/ui/ButtonLink";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const recentPosts = getRecentPosts(3).filter((p) => p.slug !== post.slug);

  // Blog content based on slug
  const getContent = () => {
    switch (slug) {
      case "ai-transforming-academic-research":
        return <AIResearchContent />;
      case "building-professional-network-linkedin":
        return <LinkedInNetworkingContent />;
      case "career-transition-academia-to-industry":
        return <CareerTransitionContent />;
      default:
        return null;
    }
  };

  return (
    <main>
      {/* Article Header */}
      <article className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center gap-3 text-sm text-[var(--text-tertiary)]">
            <span className="rounded-full bg-brand-primary px-3 py-1 text-xs font-semibold text-white">
              {post.category}
            </span>
            <time>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
            <span>•</span>
            <span>By {post.author}</span>
          </div>

          <h1 className="font-serif text-5xl font-bold leading-tight text-[var(--text-primary)] lg:text-6xl">
            {post.title}
          </h1>

          <p className="mt-6 text-xl leading-relaxed text-[var(--text-secondary)]">{post.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[var(--bg-secondary)] px-3 py-1 text-sm text-[var(--text-tertiary)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Article Content */}
      <section className="border-t border-[var(--border-default)] px-6 py-12">
        <div className="mx-auto max-w-4xl space-y-12">{getContent()}</div>
      </section>

      {/* Related Articles */}
      {recentPosts.length > 0 && (
        <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-8 font-serif text-3xl font-bold text-[var(--text-primary)]">Related Articles</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {recentPosts.map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`} className="card group">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-primary">
                    {relatedPost.category}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[var(--text-primary)] group-hover:text-brand-primary">
                    {relatedPost.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{relatedPost.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold text-[var(--text-primary)]">Ready to Get Started?</h2>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Let's discuss how we can help you achieve your goals.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Schedule a Consultation</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}

// Content Components
function AIResearchContent() {
  return (
    <>
      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          The AI Revolution in Academia
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Artificial intelligence is fundamentally changing how research is conducted across all disciplines. From 
          automating literature reviews to analyzing complex datasets, AI tools are enabling researchers to work 
          more efficiently and discover insights that were previously hidden in massive amounts of data.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          At <Link href="/services" className="text-brand-primary hover:underline">LoraTech Solutions</Link>, we've 
          witnessed firsthand how AI is transforming academic research. Our <Link href="/services/research-mentor" className="text-brand-primary hover:underline">Research Mentor</Link> program 
          now incorporates AI tools to help researchers accelerate their work while maintaining academic rigor.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Automated Literature Reviews
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          One of the most time-consuming aspects of research is conducting comprehensive literature reviews. AI-powered 
          tools can now scan thousands of papers in minutes, identifying relevant studies, extracting key findings, 
          and even suggesting connections between different research areas that human researchers might miss.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Tools like Semantic Scholar, Connected Papers, and specialized AI research assistants can help researchers 
          stay on top of the latest developments in their field without spending weeks reading papers.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Data Analysis at Scale
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Machine learning algorithms can analyze datasets that would be impossible for humans to process manually. 
          Whether it's genomic data, social media trends, or climate patterns, AI enables researchers to identify 
          patterns and correlations at unprecedented scale and speed.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Our <Link href="/services/skillsync" className="text-brand-primary hover:underline">SkillSync Academy</Link> offers 
          training in Python, R, and machine learning frameworks to help researchers leverage these powerful tools 
          in their work.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Writing and Publishing Assistance
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          AI writing assistants can help researchers improve their manuscripts by suggesting clearer phrasing, 
          identifying grammatical errors, and even checking for potential plagiarism. While these tools don't 
          replace human creativity and critical thinking, they can significantly speed up the writing process.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          However, it's crucial to use these tools ethically and maintain academic integrity. Our research mentors 
          provide guidance on appropriate use of AI tools in academic writing.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Ethical Considerations
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          As AI becomes more prevalent in research, it's essential to address ethical concerns. Issues like data 
          privacy, algorithmic bias, reproducibility, and proper attribution need careful consideration. Researchers 
          must be transparent about their use of AI tools and ensure their work remains rigorous and ethical.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          The Future of Research
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Looking ahead, AI will continue to evolve and offer new possibilities for research. From automated 
          hypothesis generation to AI-assisted peer review, the research landscape is changing rapidly. Researchers 
          who embrace these tools while maintaining critical thinking and ethical standards will be best positioned 
          to succeed.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Whether you're just starting your research journey or looking to incorporate AI into your existing work, 
          our team at LoraTech Solutions can help. <Link href="/contact" className="text-brand-primary hover:underline">Contact us</Link> to 
          learn more about our research mentorship and training programs.
        </p>
      </div>
    </>
  );
}

function LinkedInNetworkingContent() {
  return (
    <>
      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Why LinkedIn Matters for Academics
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          LinkedIn is no longer just for corporate professionals. It has become an essential platform for academics 
          to build their professional brand, connect with colleagues worldwide, and discover collaboration opportunities. 
          With over 900 million users, LinkedIn offers unprecedented access to the global academic and professional community.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Our <Link href="/services/educonnect" className="text-brand-primary hover:underline">EduConnect Advantage</Link> program 
          specializes in helping academics optimize their LinkedIn presence to maximize career opportunities.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Optimizing Your Profile
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Your LinkedIn profile is your digital business card. Start with a professional photo and a compelling 
          headline that goes beyond just your job title. Instead of "PhD Student at XYZ University," try 
          "Researching Climate Change Solutions | Data Science | Published in Nature."
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Your summary should tell your professional story: What drives your research? What impact do you want to make? 
          What unique skills and perspectives do you bring? Make it engaging and accessible to both academics and 
          non-academics.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Building Your Network Strategically
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Quality matters more than quantity. Connect with people in your research area, potential collaborators, 
          conference attendees, and thought leaders in your field. When sending connection requests, always include 
          a personalized note explaining why you want to connect.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Engage with your network regularly by liking, commenting, and sharing relevant content. This keeps you 
          visible and helps build genuine relationships over time.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Creating Valuable Content
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary]]">
          Share your research findings in accessible language. Post about conference presentations, paper publications, 
          or interesting articles you've read. Use a mix of text posts, articles, and multimedia content to keep your 
          audience engaged.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Don't just talk about your own work—share insights, comment on trends in your field, and engage with broader 
          conversations. This positions you as a thought leader and attracts more opportunities.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Leveraging LinkedIn for Career Opportunities
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Many academic and industry positions are posted on LinkedIn before anywhere else. Turn on job alerts for 
          relevant positions and keep your profile updated with your latest accomplishments. Recruiters actively 
          search LinkedIn for qualified candidates, so make sure your profile includes relevant keywords.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          If you're considering a transition from academia to industry, our <Link href="/services/careerpath" className="text-brand-primary hover:underline">CareerPath Builder</Link> service 
          can help you position yourself effectively for industry roles.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Next Steps
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Building a strong LinkedIn presence takes time and consistency, but the benefits are worth it. Start by 
          optimizing your profile, connecting with 10-15 people in your field, and committing to posting at least 
          once a week.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Need help getting started? <Link href="/contact" className="text-brand-primary hover:underline">Schedule a consultation</Link> with 
          our team to develop a personalized LinkedIn strategy that aligns with your career goals.
        </p>
      </div>
    </>
  );
}

function CareerTransitionContent() {
  return (
    <>
      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Understanding the Transition
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Making the jump from academia to industry is a significant career move that many PhDs and postdocs consider. 
          While your academic training has equipped you with valuable skills, successfully transitioning requires 
          understanding how these skills translate to industry needs and learning to communicate your value in a 
          new context.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          At <Link href="/" className="text-brand-primary hover:underline">LoraTech Solutions</Link>, we've helped 
          hundreds of academics successfully transition to industry roles through our <Link href="/services/careerpath" className="text-brand-primary hover:underline">CareerPath Builder</Link> program.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Identifying Transferable Skills
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Your PhD has given you more than just technical knowledge. You've developed critical thinking, problem-solving, 
          project management, communication, and collaboration skills—all highly valued in industry. The key is learning 
          to articulate these skills in industry terms.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          For example, instead of "conducted research on X," try "analyzed complex datasets to identify patterns and 
          derive actionable insights." Translate your academic achievements into business outcomes.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Building Industry-Relevant Skills
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          While your research skills are valuable, you may need to develop additional technical skills for your target 
          industry role. Data scientists need programming skills, product managers need business acumen, and consultants 
          need client management experience.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Our <Link href="/services/skillsync" className="text-brand-primary hover:underline">SkillSync Academy</Link> offers 
          training in Python, data analytics, AI/ML, and other in-demand skills to help you fill any gaps.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Crafting Your Industry Resume
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Academic CVs and industry resumes are very different. Industry resumes should be concise (1-2 pages), 
          focus on impact and achievements rather than responsibilities, and use action verbs and quantifiable results. 
          Highlight projects, skills, and accomplishments relevant to your target role.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Our career coaching team can help you transform your academic CV into a compelling industry resume that 
          gets noticed by recruiters and hiring managers.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Networking Your Way In
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Many industry positions are filled through referrals and networking rather than public job postings. Build 
          your industry network through LinkedIn, professional associations, conferences, and informational interviews. 
          Connect with PhDs who have made successful transitions and learn from their experiences.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Our <Link href="/services/globalconnect" className="text-brand-primary hover:underline">GlobalConnect Network</Link> can 
          help you build professional connections across industries and geographies.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Preparing for Industry Interviews
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Industry interviews are different from academic job talks. Expect behavioral questions, case studies, and 
          technical assessments. Practice explaining your research in 30 seconds, prepare stories that demonstrate 
          your skills, and research the company thoroughly.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          We offer mock interviews and interview preparation coaching to help you feel confident and prepared for 
          any interview situation.
        </p>
      </div>

      <div>
        <h2 className="mb-6 font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Making the Leap
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Transitioning from academia to industry can be challenging, but it's also incredibly rewarding. You'll 
          apply your skills to real-world problems, work in collaborative teams, and often enjoy better work-life 
          balance and compensation.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Ready to explore your industry options? <Link href="/contact" className="text-brand-primary hover:underline">Schedule a consultation</Link> to 
          discuss your career goals and create a personalized transition strategy.
        </p>
      </div>
    </>
  );
}
