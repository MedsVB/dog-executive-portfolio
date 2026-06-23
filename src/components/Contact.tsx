import { dogProfile } from '../data/dogProfile';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding border-t border-border"
      aria-labelledby="contact-heading"
    >
      <div className="container-narrow">
        <SectionHeader
          label="Inquiries"
          title="Let's Connect"
          description={dogProfile.contactNote}
          align="center"
        />

        <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface p-8 text-center shadow-sm sm:p-10">
          <p className="text-sm text-ink-muted sm:text-base">
            {dogProfile.contactDisclaimer}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={`mailto:${dogProfile.email}`}
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-md"
            >
              Send an Inquiry
            </a>
            <a
              href={dogProfile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border-strong bg-canvas px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-gold hover:text-gold"
            >
              LinkedIn
            </a>
            <a
              href={dogProfile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border-strong bg-canvas px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-gold hover:text-gold"
            >
              Instagram
            </a>
          </div>

          <p className="mt-8 font-mono text-xs text-ink-subtle">
            {dogProfile.email}
          </p>
        </div>
      </div>
    </section>
  );
}
