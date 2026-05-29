/**
 * CookSetu wordmark — a warm-brown rounded square holding a bone
 * chef's toque with a brick corner-tab, paired with the wordmark
 * "CookSetu" (italic "Setu") in display serif.
 */
export function Logo({ size = 32, inverse = false }: { size?: number; inverse?: boolean }) {
  const slate = inverse ? "var(--bone)" : "var(--slate-700)";
  const bone = inverse ? "var(--slate-700)" : "var(--bone)";
  const accent = "var(--accent-500)";
  const text = inverse ? "var(--bone)" : "var(--slate-700)";

  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 56 56"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="4" y="4" width="48" height="48" rx="8" fill={slate} />
        <Toque face={bone} band={slate} />
        <path d="M52 4v9h-9c0-4.971 4.029-9 9-9z" fill={accent} />
      </svg>
      <span
        className="text-[24px] tracking-[-0.01em]"
        style={{ fontFamily: "var(--font-display)", color: text }}
      >
        Cook
        <em style={{ fontStyle: "italic" }}>Setu</em>
      </span>
    </div>
  );
}

/** Just the rounded mark — used as favicon-style accent. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      <rect x="4" y="4" width="48" height="48" rx="8" fill="var(--slate-700)" />
      <Toque face="var(--bone)" band="var(--slate-700)" />
      <path d="M52 4v9h-9c0-4.971 4.029-9 9-9z" fill="var(--accent-500)" />
    </svg>
  );
}

/** A chef's toque — scalloped puffy top over a banded base. */
function Toque({ face, band }: { face: string; band: string }) {
  return (
    <g>
      <path
        d="M18.5 34C15.2 34 14 30.2 16.6 28.4 15.4 24.8 19 22 22.2 23.8 23.8 20.6 28.8 20.6 30.4 23.8 33.6 22 37.2 24.8 36 28.4 38.6 30.2 37.4 34 34.1 34Z"
        fill={face}
      />
      <path d="M19 34H37V39.5C37 40.3 36.3 41 35.5 41H20.5C19.7 41 19 40.3 19 39.5Z" fill={face} />
      <path d="M23 36.5V39M28 36.5V39M33 36.5V39" stroke={band} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}
