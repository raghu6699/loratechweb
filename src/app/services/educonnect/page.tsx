import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "EduConnect Advantage - Professional Profile Development",
  description: "LinkedIn optimization, professional branding, and academic networking strategies to enhance your career visibility and opportunities.",
};

export default function EduConnectPage() {
  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary text-5xl">
              🎓
            </div>
            <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
              EduConnect Advantage
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
              Elevate your professional profile through LinkedIn optimization, personal branding, and strategic 
              networking. Stand out in the academic and professional world.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Boost Your Profile</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Transform Your Professional Presence
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            In today's digital age, your online presence is often the first impression you make on potential 
            employers, collaborators, and academic peers. Our EduConnect Advantage service helps you craft a 
            compelling professional narrative that opens doors to new opportunities.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                LinkedIn Optimization
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Professional profile makeover including headline, summary, experience, and skills optimization 
                for maximum visibility and engagement.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Personal Brand Development
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Create a cohesive professional identity across platforms that authentically represents your 
                expertise and career aspirations.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Networking Strategies
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Learn proven techniques for building meaningful professional connections and engaging with 
                your academic and industry communities.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Content Strategy
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Develop a content plan for sharing your research, insights, and expertise to establish 
                thought leadership in your field.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            What You'll Achieve
          </h2>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Increased Visibility</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Optimize your profile to appear in more searches and attract opportunities from recruiters and collaborators.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Professional Credibility</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Present yourself as an authority in your field with a polished, professional online presence.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Expanded Network</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Build meaningful connections with peers, mentors, and industry leaders in your field.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Career Opportunities</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Position yourself for better job offers, speaking engagements, and collaboration opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-brand-primary to-brand-secondary px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold">Ready to Stand Out?</h2>
          <p className="mt-4 text-lg opacity-90">
            Let's build a professional profile that opens doors to new opportunities.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" className="bg-white !text-brand-primary hover:bg-gray-100">
              Get Started Today
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
