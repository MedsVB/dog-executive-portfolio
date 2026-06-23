import { dogProfile } from '../data/dogProfile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="container-wide flex flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="text-sm text-ink-subtle">
          &copy; {year} {dogProfile.name}. All tail wags reserved.
        </p>
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <a
            href={dogProfile.sourceRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-ink-muted transition-colors hover:text-gold"
          >
            View Source on GitHub
          </a>
          <p className="text-xs text-ink-subtle">
            Chief Morale Officer · {dogProfile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
