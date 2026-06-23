import { dogProfile } from '../data/dogProfile';
import { SectionHeader } from './SectionHeader';

export function CoreCompetencies() {
  return (
    <section
      id="competencies"
      className="section-padding"
      aria-labelledby="competencies-heading"
    >
      <div className="container-wide">
        <SectionHeader
          label="Expertise"
          title="Core Competencies"
          description="A curated portfolio of strategic capabilities developed across multiple household divisions."
        />

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {dogProfile.competencies.map((skill) => (
            <li key={skill}>
              <div className="group flex h-full items-center rounded-xl border border-border bg-surface px-5 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md">
                <span
                  className="mr-3 h-2 w-2 shrink-0 rounded-full bg-gold transition-transform group-hover:scale-125"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-ink sm:text-base">
                  {skill}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
