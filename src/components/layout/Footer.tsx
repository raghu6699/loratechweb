import Link from "next/link";

export default function Footer() {
  const services = [
    { name: "Research Mentor", href: "/services/research-mentor" },
    { name: "EduConnect Advantage", href: "/services/educonnect" },
    { name: "CareerPath Builder", href: "/services/careerpath" },
    { name: "SkillSync Academy", href: "/services/skillsync" },
    { name: "GlobalConnect Network", href: "/services/globalconnect" },
    { name: "TechBridge Solutions", href: "/services/techbridge" },
  ];

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const legal = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Refund Policy", href: "/refund" },
  ];

  return (
    <footer className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 text-2xl font-bold text-brand-primary">LoraTech</div>
            <p className="text-sm text-[var(--text-secondary)]">
              Empowering academics and businesses with research mentorship, career development, and cutting-edge tech solutions.
            </p>
            <div className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
              <p>📧 loratechsolutions@gmail.com</p>
              <p>📞 +91 (861) 853-2085</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">
              Services
            </h3>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-brand-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">
              Company
            </h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-brand-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">
              Legal
            </h3>
            <ul className="space-y-2">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-brand-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-default)] pt-8 text-center text-sm text-[var(--text-tertiary)]">
          <p>&copy; {new Date().getFullYear()} LoraTech Solutions. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
