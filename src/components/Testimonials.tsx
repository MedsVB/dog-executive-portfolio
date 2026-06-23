import { dogProfile } from '../data/dogProfile';
import { SectionHeader } from './SectionHeader';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding bg-surface"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-wide">
        <SectionHeader
          label="Endorsements"
          title="What Stakeholders Say"
          description="Peer reviews from key partners across the household ecosystem."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {dogProfile.testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.author}
              className="flex flex-col rounded-2xl border border-border bg-canvas/50 p-7 transition-shadow hover:shadow-md sm:p-8"
            >
              <span
                className="font-serif text-5xl leading-none text-gold/40"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p className="mt-2 flex-1 text-base leading-relaxed text-ink-muted italic">
                {testimonial.quote}
              </p>

              <footer className="mt-6 border-t border-border pt-5">
                <cite className="not-italic">
                  <p className="text-sm font-semibold text-ink">
                    {testimonial.author}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-subtle">
                    {testimonial.role}
                  </p>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
