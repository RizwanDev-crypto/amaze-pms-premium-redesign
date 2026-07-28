export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="logo" aria-label="Amaze PMS home">
      <span className="logo-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {!compact && (
        <span className="logo-copy">
          <strong>AMAZE</strong>
          <small>Property Management</small>
        </span>
      )}
    </a>
  );
}
