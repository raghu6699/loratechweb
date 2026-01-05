import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "GlobalConnect Network - International Networking & Collaboration",
  description: "Access global research networks, conference support, and international collaboration opportunities for academics and professionals.",
};

export default function GlobalConnectPage() {
  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary text-5xl">
              🌍
            </div>
            <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
              GlobalConnect Network
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
              Expand your professional horizons with international networking opportunities, conference support, 
              and global collaboration facilitation for academics and researchers.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Join the Network</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Connect Globally, Grow Exponentially
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            In an increasingly interconnected world, building a global professional network is essential for 
            academic and career success. GlobalConnect Network provides the resources, guidance, and connections 
            you need to participate in the international academic community.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Conference Support
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Guidance on selecting conferences, abstract preparation, presentation coaching, and logistics 
                planning for international events.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Collaboration Facilitation
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Connect with international researchers and institutions for joint projects, co-authorship 
                opportunities, and research partnerships.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Global Network Access
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Join our network of academics, researchers, and professionals spanning multiple countries 
                and research domains.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                Academic Mobility
              </h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Support for visiting researcher positions, sabbaticals, and international academic exchanges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            How We Help
          </h2>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Conference Selection</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Identify the most impactful conferences in your field based on your research interests and 
                  career goals.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Presentation Coaching</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Prepare compelling presentations and posters that effectively communicate your research to 
                  international audiences.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Networking Strategies</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Learn effective techniques for building professional relationships at conferences and through 
                  online platforms.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Collaboration Matchmaking</h3>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Connect with potential collaborators whose research interests and expertise complement yours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Success Stories
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="card">
              <p className="text-sm italic text-[var(--text-secondary)]">
                "GlobalConnect helped me present my research at an international conference in Singapore. 
                The experience opened doors to collaboration opportunities I never imagined possible."
              </p>
              <p className="mt-4 font-semibold text-[var(--text-primary)]">— Dr. Priya K., Research Scholar</p>
            </div>

            <div className="card">
              <p className="text-sm italic text-[var(--text-secondary)]">
                "Through GlobalConnect's network, I found co-authors for my paper from three different countries. 
                The collaborative experience enriched my research tremendously."
              </p>
              <p className="mt-4 font-semibold text-[var(--text-primary)]">— Prof. Rajesh M., Assistant Professor</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-brand-primary to-brand-secondary px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold">Ready to Go Global?</h2>
          <p className="mt-4 text-lg opacity-90">
            Let's expand your professional network and create international opportunities.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" className="bg-white !text-brand-primary hover:bg-gray-100">
              Get Started
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
