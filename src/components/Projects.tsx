import { dogProfile } from '../data/dogProfile';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section
      id="projects"
      className="section-padding"
      aria-labelledby="projects-heading"
    >
      <div className="container-wide">
        <SectionHeader
          label="Portfolio"
          title="Selected Projects"
          description="High-impact initiatives demonstrating strategic thinking and operational excellence."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {dogProfile.projects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg sm:p-8"
            >
              <h3 className="font-serif text-xl font-semibold text-ink transition-colors group-hover:text-gold sm:text-2xl">
                {project.name}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Project tags">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <span className="inline-block rounded-full bg-canvas px-3 py-1 text-xs font-medium text-ink-muted ring-1 ring-border">
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
