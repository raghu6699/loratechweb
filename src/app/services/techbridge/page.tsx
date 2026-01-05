import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "TechBridge Solutions - Enterprise Technology Consulting",
  description: "AI/ML solutions, web development, cloud services, and digital transformation consulting for enterprises.",
};

export default function TechBridgePage() {
  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary text-5xl">
              ⚡
            </div>
            <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
              TechBridge Solutions
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
              Transform your business with cutting-edge technology solutions. AI/ML development, web applications, 
              cloud services, and digital transformation consulting.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Transform Your Business</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Enterprise Technology Solutions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            TechBridge Solutions brings enterprise-grade technology expertise to help businesses leverage the 
            power of AI/ML, modern web technologies, and cloud computing. We partner with you to design, develop, 
            and deploy solutions that drive real business value.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                AI & Machine Learning
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Custom AI/ML solutions for predictive analytics, natural language processing, computer vision, 
                and intelligent automation tailored to your business needs.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Web & Mobile Development
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Modern, scalable web and mobile applications built with cutting-edge technologies and best 
                practices for optimal performance.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Data Analytics & BI
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Transform raw data into actionable insights with custom dashboards, reporting systems, and 
                advanced analytics solutions.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Cloud & DevOps
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Cloud migration, infrastructure optimization, CI/CD pipelines, and DevOps practices for 
                reliable, scalable deployments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Our Expertise
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">AI/ML Technologies</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>• TensorFlow & PyTorch</li>
                <li>• Natural Language Processing</li>
                <li>• Computer Vision</li>
                <li>• Predictive Analytics</li>
                <li>• Deep Learning Models</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Web Technologies</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>• React & Next.js</li>
                <li>• Node.js & Python</li>
                <li>• RESTful APIs</li>
                <li>• Database Design</li>
                <li>• Progressive Web Apps</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Cloud Platforms</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>• AWS & Azure</li>
                <li>• Google Cloud Platform</li>
                <li>• Kubernetes & Docker</li>
                <li>• Serverless Architecture</li>
                <li>• Infrastructure as Code</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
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
                <h3 className="font-semibold text-[var(--text-primary)]">Discovery & Analysis</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  We start by understanding your business objectives, challenges, and technical requirements 
                  through comprehensive discovery sessions.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                2
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Solution Design</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Our architects design scalable, secure solutions aligned with industry best practices and 
                  your business goals.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                3
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Agile Development</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Iterative development with regular demos and feedback loops ensures the solution meets your 
                  evolving needs.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                4
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Testing & Quality Assurance</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Rigorous testing processes ensure reliability, performance, and security before deployment.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                5
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Deployment & Support</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Smooth deployment and ongoing support to ensure your solution continues delivering value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Industries We Serve
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-4">
            <div className="card text-center">
              <div className="text-3xl">🏥</div>
              <h3 className="mt-3 font-semibold text-[var(--text-primary)]">Healthcare</h3>
            </div>

            <div className="card text-center">
              <div className="text-3xl">🏦</div>
              <h3 className="mt-3 font-semibold text-[var(--text-primary)]">Finance</h3>
            </div>

            <div className="card text-center">
              <div className="text-3xl">🛒</div>
              <h3 className="mt-3 font-semibold text-[var(--text-primary)]">E-commerce</h3>
            </div>

            <div className="card text-center">
              <div className="text-3xl">🎓</div>
              <h3 className="mt-3 font-semibold text-[var(--text-primary)]">Education</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-brand-primary to-brand-secondary px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold">Ready to Innovate?</h2>
          <p className="mt-4 text-lg opacity-90">
            Let's discuss how TechBridge Solutions can transform your business with technology.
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
