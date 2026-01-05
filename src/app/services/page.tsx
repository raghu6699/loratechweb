import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";

export default function ServicesPage() {
  const services = [
    {
      title: "Research Mentor",
      slug: "research-mentor",
      icon: "📚",
      description: "Expert guidance for academic research, paper writing, and publication strategies",
      features: [
        "One-on-one research mentorship",
        "Paper writing and editing support",
        "Publication strategy and journal selection",
        "Literature review guidance",
        "Thesis and dissertation coaching",
      ],
    },
    {
      title: "EduConnect Advantage",
      slug: "educonnect",
      icon: "🎓",
      description: "Career profile advancement through LinkedIn optimization and professional networking",
      features: [
        "LinkedIn profile optimization",
        "Professional brand development",
        "Academic networking strategies",
        "Online presence management",
        "Career visibility enhancement",
      ],
    },
    {
      title: "CareerPath Builder",
      slug: "careerpath",
      icon: "💼",
      description: "Career coaching, CV enhancement, and interview preparation for success",
      features: [
        "Career strategy consultation",
        "Professional CV and resume writing",
        "Interview preparation coaching",
        "Job search optimization",
        "Career transition support",
      ],
    },
    {
      title: "SkillSync Academy",
      slug: "skillsync",
      icon: "🚀",
      description: "Professional skills training in data analytics, AI/ML, and emerging technologies",
      features: [
        "Data analytics training",
        "AI/ML fundamentals and applications",
        "Python and R programming",
        "Business intelligence tools",
        "Industry-relevant certifications",
      ],
    },
    {
      title: "GlobalConnect Network",
      slug: "globalconnect",
      icon: "🌍",
      description: "International networking opportunities and global conference support",
      features: [
        "Conference participation support",
        "International collaboration facilitation",
        "Global research network access",
        "Academic mobility guidance",
        "Cross-border project opportunities",
      ],
    },
    {
      title: "TechBridge Solutions",
      slug: "techbridge",
      icon: "⚡",
      description: "Enterprise tech consulting for AI/ML, web development, and digital transformation",
      features: [
        "AI/ML solution development",
        "Web and mobile applications",
        "Data analytics and visualization",
        "Cloud migration and optimization",
        "Digital transformation consulting",
      ],
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
            Our Services
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
            Comprehensive solutions for academics and enterprises, from research mentorship to technology consulting. 
            Choose the service that best fits your needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.slug} className="card flex flex-col">
                <div className="text-5xl">{service.icon}</div>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {service.title}
                </h2>
                <p className="mt-2 text-[var(--text-secondary)]">{service.description}</p>
                
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                      <span className="mt-0.5 text-brand-primary">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-primary block text-center text-sm"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold text-[var(--text-primary)]">
            Not Sure Which Service Is Right for You?
          </h2>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Schedule a free consultation and we'll help you find the perfect solution.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Schedule a Consultation</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
