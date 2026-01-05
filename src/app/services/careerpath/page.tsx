import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "CareerPath Builder - Career Coaching & CV Writing",
  description: "Professional career coaching, CV enhancement, interview preparation, and job search strategies to advance your career.",
};

export default function CareerPathPage() {
  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary text-5xl">
              💼
            </div>
            <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
              CareerPath Builder
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
              Strategic career coaching, professional CV writing, and interview preparation to help you 
              land your dream job and advance your career.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Start Building Your Path</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Navigate Your Career Journey
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            Whether you're transitioning to a new role, advancing in your current field, or exploring new 
            career paths, our CareerPath Builder service provides the guidance and tools you need to succeed. 
            We combine strategic career planning with practical job search support.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Career Strategy Consultation
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                One-on-one sessions to clarify your career goals, identify opportunities, and create a 
                personalized action plan for success.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Professional CV Writing
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Expert CV and resume writing services that highlight your achievements and position you 
                as the ideal candidate for your target roles.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Interview Preparation
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Mock interviews, feedback sessions, and strategies to help you confidently navigate any 
                interview situation and secure job offers.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Job Search Optimization
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Targeted job search strategies, application optimization, and networking techniques to 
                maximize your chances of landing interviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Our Process
          </h2>

          <div className="mt-8 space-y-8">
            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                1
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Career Assessment</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  We start by understanding your background, skills, goals, and target opportunities through 
                  a comprehensive career assessment.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                2
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Strategy Development</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Together, we create a customized career strategy and action plan aligned with your goals 
                  and market realities.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                3
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Materials Preparation</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  We craft compelling CVs, cover letters, and other application materials that showcase 
                  your unique value proposition.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                4
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Interview Coaching</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Practice interviews, receive feedback, and develop strategies to confidently present 
                  yourself to potential employers.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                5
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Ongoing Support</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Continue receiving guidance and support as you navigate offers, negotiations, and career transitions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-brand-primary to-brand-secondary px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold">Ready to Advance Your Career?</h2>
          <p className="mt-4 text-lg opacity-90">
            Let's work together to achieve your career goals.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" className="bg-white !text-brand-primary hover:bg-gray-100">
              Schedule a Consultation
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
