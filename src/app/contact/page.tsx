import type { Metadata } from "next";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch",
  description: "Contact LoraTech Solutions for research mentorship, career development, or technology consulting services. We're here to help you succeed.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="border-b border-[var(--border-default)] bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-serif text-5xl font-bold text-[var(--text-primary)] lg:text-6xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">
            Have a question or ready to get started? We're here to help you achieve your academic and business goals.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)]">
                Contact Information
              </h2>
              <p className="mt-4 text-lg text-[var(--text-secondary)]">
                Reach out to us through any of the following channels. We typically respond within 24 hours.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-2xl text-white">
                    📧
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">Email</h3>
                    <a
                      href="mailto:loratechsolutions@gmail.com"
                      className="mt-1 text-[var(--text-secondary)] hover:text-brand-primary"
                    >
                      loratechsolutions@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-2xl text-white">
                    📞
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">Phone</h3>
                    <a
                      href="tel:+918618532085"
                      className="mt-1 text-[var(--text-secondary)] hover:text-brand-primary"
                    >
                      +91 (861) 853-2085
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-2xl text-white">
                    ⏰
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">Business Hours</h3>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      Monday - Saturday: 9:00 AM - 6:00 PM IST
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 card">
                <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                  What to Expect
                </h3>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="mt-0.5 text-brand-primary">✓</span>
                    <span>Response within 24 hours on business days</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="mt-0.5 text-brand-primary">✓</span>
                    <span>Free initial consultation to understand your needs</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="mt-0.5 text-brand-primary">✓</span>
                    <span>Customized solution proposal based on your requirements</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="mt-0.5 text-brand-primary">✓</span>
                    <span>Transparent pricing with no hidden costs</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card">
              <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
                Send Us a Message
              </h2>
              <p className="mt-2 text-[var(--text-secondary)]">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
              
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)] px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-serif text-3xl font-bold text-[var(--text-primary)] lg:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-12 space-y-6">
            <div className="card">
              <h3 className="font-semibold text-[var(--text-primary)]">
                How quickly can you start working with me?
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                After our initial consultation, we can typically begin services within 3-5 business days, 
                depending on the service and current workload.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-[var(--text-primary)]">
                Do you offer custom packages?
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Yes! We understand every client has unique needs. We can create customized service packages 
                that combine multiple offerings to best suit your requirements and budget.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-[var(--text-primary)]">
                What is your refund policy?
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                We offer a satisfaction guarantee. If you're not happy with our services within the first 
                week, we'll work with you to make it right or provide a full refund.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-[var(--text-primary)]">
                Do you work with international clients?
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Absolutely! We work with clients across 20+ countries and can accommodate different time 
                zones and communication preferences.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
