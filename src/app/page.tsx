import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";

export default function HomePage() {
  const services = [
    {
      title: "Research Mentor",
      description: "Expert guidance for academic research, paper writing, and publication strategies.",
      icon: "📚",
      href: "/services/research-mentor",
    },
    {
      title: "EduConnect Advantage",
      description: "Career profile advancement through LinkedIn optimization and professional networking.",
      icon: "🎓",
      href: "/services/educonnect",
    },
    {
      title: "CareerPath Builder",
      description: "Career coaching, CV enhancement, and interview preparation for success.",
      icon: "💼",
      href: "/services/careerpath",
    },
    {
      title: "SkillSync Academy",
      description: "Professional skills training in data analytics, AI/ML, and emerging technologies.",
      icon: "🚀",
      href: "/services/skillsync",
    },
    {
      title: "GlobalConnect Network",
      description: "International networking opportunities and global conference support.",
      icon: "🌍",
      href: "/services/globalconnect",
    },
    {
      title: "TechBridge Solutions",
      description: "Enterprise tech consulting for AI/ML, web development, and digital transformation.",
      icon: "⚡",
      href: "/services/techbridge",
    },
  ];

  const stats = [
    { value: "500+", label: "Clients Served" },
    { value: "95%", label: "Success Rate" },
    { value: "10+", label: "Years Experience" },
    { value: "50+", label: "Research Papers Published" },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center">
              <h1 className="font-serif text-5xl font-bold leading-tight text-[var(--text-primary)] lg:text-6xl">
                We Collaborate with{" "}
                <span className="text-brand-primary">Ambitious Teams</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">
                Empowering academics and businesses with research mentorship, career development, and cutting-edge technology solutions.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/contact">Get Started</ButtonLink>
                <ButtonLink href="/services" variant="secondary">
                  Explore Services
                </ButtonLink>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-bold text-brand-primary">{stat.value}</div>
                    <div className="mt-1 text-sm text-[var(--text-tertiary)]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-primary/20 blur-3xl"></div>
                <div className="relative card p-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-2xl">
                        📚
                      </div>
                      <div>
                        <div className="font-semibold text-[var(--text-primary)]">Academic Excellence</div>
                        <div className="text-sm text-[var(--text-secondary)]">Research & Publications</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-2xl">
                        💼
                      </div>
                      <div>
                        <div className="font-semibold text-[var(--text-primary)]">Career Growth</div>
                        <div className="text-sm text-[var(--text-secondary)]">Professional Development</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-2xl">
                        ⚡
                      </div>
                      <div>
                        <div className="font-semibold text-[var(--text-primary)]">Tech Innovation</div>
                        <div className="text-sm text-[var(--text-secondary)]">AI/ML & Digital Solutions</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-serif text-4xl font-bold text-[var(--text-primary)] lg:text-5xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
              Comprehensive solutions for academics and enterprises, from research mentorship to technology consulting.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.href} href={service.href} className="card group transition-all hover:shadow-lg">
                <div className="text-5xl">{service.icon}</div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)] group-hover:text-brand-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">{service.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                    <path d="M6 3l5 5-5 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <ButtonLink href="/services">View All Services</ButtonLink>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-serif text-4xl font-bold text-[var(--text-primary)] lg:text-5xl">
                Why Choose LoraTech?
              </h2>
              <p className="mt-4 text-lg text-[var(--text-secondary)]">
                We combine academic expertise with industry experience to deliver results that matter.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">Expert Guidance</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Industry professionals and academic experts with proven track records.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">Personalized Approach</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Tailored solutions that align with your unique goals and challenges.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">Proven Results</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    95% success rate with clients achieving their academic and business objectives.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">End-to-End Support</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Comprehensive services from initial consultation to final delivery and beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold text-[var(--text-primary)] lg:text-5xl">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Let's discuss how we can help you achieve your academic and business goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">Schedule a Consultation</ButtonLink>
            <ButtonLink href="/blog" variant="secondary">
              Read Our Blog
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
