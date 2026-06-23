import { dogProfile } from '../data/dogProfile';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding border-t border-border bg-surface"
      aria-labelledby="experience-heading"
    >
      <div className="container-narrow">
        <SectionHeader
          label="Career"
          title="Professional Experience"
          description="A distinguished track record of leadership across home-office operations."
        />

        <ol className="relative space-y-10">
          {dogProfile.experience.map((role, index) => (
            <li
              key={`${role.title}-${role.company}`}
              className="relative pl-8 sm:pl-10"
            >
              {/* Timeline line */}
              {index < dogProfile.experience.length - 1 && (
                <span
                  className="absolute left-[7px] top-8 h-[calc(100%+1.5rem)] w-px bg-border-strong sm:left-[9px]"
                  aria-hidden="true"
                />
              )}

              {/* Timeline dot */}
              <span
                className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-gold bg-surface sm:left-[2px]"
                aria-hidden="true"
              />

              <article className="rounded-2xl border border-border bg-canvas/40 p-6 transition-shadow hover:shadow-md sm:p-8">
                <header className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-gold">
                      {role.company}
                    </p>
                  </div>
                  <time className="mt-2 shrink-0 text-sm text-ink-subtle sm:mt-1">
                    {role.period}
                  </time>
                </header>

                <ul className="mt-5 space-y-2.5">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed text-ink-muted sm:text-base"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
