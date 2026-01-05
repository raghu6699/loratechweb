import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Research Mentor - Academic Research Guidance",
  description: "Expert guidance for academic research, paper writing, publication strategies, and thesis development. Get personalized mentorship for your research journey.",
};

export default function ResearchMentorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary text-5xl">
              📚
            </div>
            <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
              Research Mentor
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
              Expert guidance for academic research, paper writing, and publication strategies. 
              Achieve your academic goals with personalized mentorship from experienced researchers.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Start Your Research Journey</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            What We Offer
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            Our Research Mentor service provides comprehensive support throughout your academic research journey. 
            Whether you're working on your first research paper or pursuing doctoral studies, our experienced 
            mentors guide you through every step of the research process.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                One-on-One Mentorship
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Personalized guidance tailored to your research area, academic level, and career goals. 
                Work directly with experts in your field.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Paper Writing Support
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                From structuring your argument to polishing your manuscript, we help you craft compelling 
                research papers that meet journal standards.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Publication Strategy
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Strategic guidance on journal selection, submission processes, and responding to reviewer 
                feedback to maximize your publication success.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Literature Review
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Learn effective strategies for conducting comprehensive literature reviews and identifying 
                research gaps in your field.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Key Features
          </h2>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Expert Mentors</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Work with PhDs and industry professionals who have published in top-tier journals and conferences.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Flexible Scheduling</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Schedule sessions at your convenience with online meetings and asynchronous feedback options.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Comprehensive Support</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  From initial concept to final publication, we support you through every stage of the research process.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Proven Track Record</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Our mentees have successfully published over 50 papers in peer-reviewed journals and conferences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Who Is This For?
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="card">
              <div className="text-3xl">🎓</div>
              <h3 className="mt-4 font-semibold text-[var(--text-primary)]">Graduate Students</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Master's and PhD students working on thesis, dissertation, or research publications.
              </p>
            </div>

            <div className="card">
              <div className="text-3xl">👨‍🏫</div>
              <h3 className="mt-4 font-semibold text-[var(--text-primary)]">Early Career Researchers</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Postdocs and junior faculty building their publication portfolio and research profile.
              </p>
            </div>

            <div className="card">
              <div className="text-3xl">💼</div>
              <h3 className="mt-4 font-semibold text-[var(--text-primary)]">Industry Professionals</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Professionals pursuing research publications or advanced degrees while working.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-brand-primary to-brand-secondary px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold">Ready to Advance Your Research?</h2>
          <p className="mt-4 text-lg opacity-90">
            Schedule a free consultation to discuss your research goals and how we can help you achieve them.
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
