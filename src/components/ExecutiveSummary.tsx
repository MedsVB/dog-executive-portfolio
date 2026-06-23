import { dogProfile } from '../data/dogProfile';
import { SectionHeader } from './SectionHeader';

export function ExecutiveSummary() {
  const paragraphs = dogProfile.executiveSummary.split('\n\n');

  return (
    <section
      id="summary"
      className="section-padding border-t border-border bg-surface"
      aria-labelledby="summary-heading"
    >
      <div className="container-narrow">
        <SectionHeader
          label="About"
          title="Executive Summary"
          description="A strategic overview of core value proposition and organizational impact."
        />

        <div className="rounded-2xl border border-border bg-canvas/50 p-8 sm:p-10">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`text-base leading-[1.8] text-ink-muted sm:text-lg ${
                index > 0 ? 'mt-5' : ''
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
