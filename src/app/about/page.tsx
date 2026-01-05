import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "About Us - Our Story & Mission",
  description: "Learn about LoraTech Solutions' mission to empower academics and businesses through research mentorship and technology innovation.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
            About LoraTech Solutions
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
            Bridging the gap between academic excellence and technological innovation since 2014.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Our Mission
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            At LoraTech Solutions, we believe that academic excellence and technological innovation go hand in hand. 
            Our mission is to empower students, researchers, and businesses by providing world-class mentorship, 
            training, and technology solutions that drive success in an increasingly competitive global landscape.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            We combine deep academic expertise with cutting-edge technology capabilities to deliver comprehensive 
            solutions that address the unique challenges faced by our clients.
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Our Values
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="card">
              <div className="text-4xl">🎯</div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--text-primary)]">
                Excellence
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                We are committed to delivering the highest quality services and exceeding expectations in 
                everything we do.
              </p>
            </div>

            <div className="card">
              <div className="text-4xl">🤝</div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--text-primary)]">
                Collaboration
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                We work closely with our clients as partners, understanding their unique needs and goals to 
                deliver tailored solutions.
              </p>
            </div>

            <div className="card">
              <div className="text-4xl">💡</div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--text-primary)]">
                Innovation
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                We stay at the forefront of academic and technological advancements, bringing cutting-edge 
                solutions to our clients.
              </p>
            </div>

            <div className="card">
              <div className="text-4xl">🌟</div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--text-primary)]">
                Integrity
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                We operate with transparency, honesty, and ethical practices in all our interactions and 
                deliverables.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Our Journey
          </h2>
          
          <div className="mt-8 space-y-8">
            <div className="flex gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg font-bold text-white">
                2014
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Foundation</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  LoraTech Solutions was founded with a vision to bridge the gap between academic research 
                  and industry innovation. Started with research mentorship services.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg font-bold text-white">
                2017
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Expansion</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Expanded services to include career development, professional training, and technology 
                  consulting as client needs evolved.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg font-bold text-white">
                2020
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Digital Transformation</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Launched AI/ML and digital transformation services, helping businesses leverage emerging 
                  technologies for competitive advantage.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg font-bold text-white">
                2024
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Global Reach</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Serving 500+ clients across multiple countries with comprehensive academic and technology 
                  solutions. 50+ research papers published.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Why Choose Us?
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-primary">500+</div>
              <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">Clients Served</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-brand-primary">95%</div>
              <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">Success Rate</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-brand-primary">10+</div>
              <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">Years Experience</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-brand-primary">50+</div>
              <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">Research Papers</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-brand-primary">20+</div>
              <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">Countries</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-brand-primary">100%</div>
              <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold text-[var(--text-primary)]">
            Ready to Work Together?
          </h2>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Join hundreds of satisfied clients who have achieved their academic and business goals with us.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Get in Touch</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
