import { dogProfile } from '../data/dogProfile';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section-padding border-t border-border bg-accent text-white"
      aria-labelledby="achievements-heading"
    >
      <div className="container-wide">
        <SectionHeader
          label="Impact"
          title="Key Achievements"
          description="Quantifiable results that speak to sustained excellence and stakeholder value."
          variant="inverse"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dogProfile.achievements.map((achievement) => (
            <div
              key={achievement.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all hover:bg-white/10 sm:p-8"
            >
              <p className="font-serif text-4xl font-semibold tracking-tight text-gold-light sm:text-5xl">
                {achievement.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                {achievement.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
