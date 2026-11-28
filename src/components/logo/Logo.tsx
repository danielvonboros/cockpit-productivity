export function Logo() {
  return (
    <svg className="brand__logo" width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="6" fill="none" stroke="var(--on-bg-accent)" strokeWidth="2" />
      <ellipse cx="16" cy="16" rx="12" ry="5" fill="none" stroke="var(--on-bg-muted)" strokeWidth="1.4" transform="rotate(-24 16 16)" />
      <circle cx="26.2" cy="11.5" r="1.8" fill="var(--signal)" />
    </svg>
  );
}
