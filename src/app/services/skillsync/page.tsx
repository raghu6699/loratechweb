import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "SkillSync Academy - Professional Skills Training",
  description: "Data analytics, AI/ML, Python programming, and emerging technology training for career advancement.",
};

export default function SkillSyncPage() {
  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary text-5xl">
              🚀
            </div>
            <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
              SkillSync Academy
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
              Master in-demand skills with hands-on training in data analytics, AI/ML, and emerging technologies. 
              Stay ahead in the rapidly evolving tech landscape.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Start Learning</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Build Future-Ready Skills
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            SkillSync Academy offers comprehensive training programs designed to equip professionals and 
            students with the technical skills demanded by today's job market. Our hands-on, project-based 
            approach ensures you gain practical experience alongside theoretical knowledge.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Data Analytics
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Master data analysis, visualization, and storytelling using Excel, SQL, Tableau, and Power BI. 
                Learn to extract insights from complex datasets.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                AI & Machine Learning
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Learn the fundamentals and applications of artificial intelligence and machine learning, 
                including deep learning and neural networks.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Python Programming
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                From basics to advanced concepts, master Python for data science, web development, automation, 
                and machine learning applications.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Business Intelligence
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Learn to design and build BI solutions, create dashboards, and generate actionable insights 
                for business decision-making.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Learning Approach
          </h2>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Project-Based Learning</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Work on real-world projects that simulate industry scenarios, building a portfolio of work 
                  you can showcase to employers.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Expert Instructors</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Learn from industry professionals with years of hands-on experience in data science, 
                  AI/ML, and software development.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Flexible Schedule</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Online and in-person options with flexible scheduling to accommodate working professionals 
                  and students.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Certification & Career Support</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Receive industry-recognized certifications and career guidance to help you transition into 
                  tech roles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Popular Programs
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="card">
              <h3 className="font-semibold text-[var(--text-primary)]">Data Analyst Bootcamp</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                12-week intensive program covering Excel, SQL, Tableau, and Python for data analysis.
              </p>
              <p className="mt-4 font-semibold text-brand-primary">12 weeks</p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-[var(--text-primary)]">AI/ML Fundamentals</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                8-week course covering machine learning algorithms, neural networks, and practical applications.
              </p>
              <p className="mt-4 font-semibold text-brand-primary">8 weeks</p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-[var(--text-primary)]">Python for Everyone</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                6-week beginner-friendly course teaching Python programming from scratch to intermediate level.
              </p>
              <p className="mt-4 font-semibold text-brand-primary">6 weeks</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-brand-primary to-brand-secondary px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold">Ready to Upskill?</h2>
          <p className="mt-4 text-lg opacity-90">
            Join thousands of learners who have transformed their careers with SkillSync Academy.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" className="bg-white !text-brand-primary hover:bg-gray-100">
              Enroll Now
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
