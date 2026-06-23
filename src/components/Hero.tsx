import { dogProfile } from '../data/dogProfile';

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
      aria-labelledby="hero-heading"
    >
      {/* Subtle background accent */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-gold/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-wide section-padding !py-0">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="fade-in-up">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Executive Portfolio
            </p>

            <h1
              id="hero-heading"
              className="font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-6xl lg:text-7xl"
            >
              {dogProfile.name}
            </h1>

            <p className="mt-4 font-serif text-xl italic text-gold sm:text-2xl">
              {dogProfile.title}
            </p>

            <p className="mt-2 text-sm font-medium text-ink-subtle sm:text-base">
              {dogProfile.subtitle}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {dogProfile.tagline}
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-muted">
              <div>
                <dt className="sr-only">Breed</dt>
                <dd>
                  <span className="font-medium text-ink">Breed:</span>{' '}
                  {dogProfile.breed}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Age</dt>
                <dd>
                  <span className="font-medium text-ink">Age:</span>{' '}
                  {dogProfile.age}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Location</dt>
                <dd>
                  <span className="font-medium text-ink">Location:</span>{' '}
                  {dogProfile.location}
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#achievements"
                className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-light hover:shadow-md"
              >
                View Career Highlights
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-border-strong bg-surface px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-gold hover:text-gold"
              >
                Contact for Opportunities
              </a>
            </div>
          </div>

          <div className="fade-in-up-delay-2 mx-auto w-full max-w-[340px] lg:mx-0">
            <figure className="group relative">
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-gold/25 to-accent/5 opacity-60 transition-opacity group-hover:opacity-80" />
              <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
                <img
                  src={dogProfile.photo.src}
                  alt={dogProfile.photo.alt}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  width={340}
                  height={425}
                />
              </div>
              <figcaption className="mt-4 text-center text-xs text-ink-subtle">
                {dogProfile.photo.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
