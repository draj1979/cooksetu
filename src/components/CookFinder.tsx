/**
 * Hero visual — a window-chromed mock of CookSetu showing verified
 * home cooks near you, with cuisine, distance, and booking status.
 */
export function CookFinder() {
  return (
    <div
      className="relative overflow-hidden rounded-[14px] border bg-white"
      style={{
        borderColor: "var(--border)",
        boxShadow:
          "0 12px 32px rgba(37,26,18,0.13), 0 2px 6px rgba(37,26,18,0.06)",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-1.5 border-b px-4 py-2.5"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
        <span
          className="ml-3 text-[11px] tracking-[-0.01em] text-fg3"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          app.cooksetu.com/nearby
        </span>
      </div>

      {/* Body */}
      <div className="p-6 md:p-7">
        <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]" style={{ color: "var(--teal-700)" }}>
          <span
            className="text-[14px] leading-none"
            style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--accent-700)", letterSpacing: 0, textTransform: "none" }}
          >
            ⌂
          </span>
          <span>CookSetu</span>
          <span style={{ color: "var(--slate-200)" }}>·</span>
          <span>6 cooks near you</span>
          <span style={{ color: "var(--slate-200)" }}>·</span>
          <span>Koramangala</span>
        </div>

        <h3
          className="mb-3 text-[19px] leading-[1.3] tracking-[-0.01em]"
          style={{ fontFamily: "var(--font-sans)", fontWeight: 600, color: "var(--fg1)" }}
        >
          A home cook near you, for tonight — or every night.
        </h3>

        <p className="mb-5 text-[14px] leading-[1.55] text-fg2">
          CookSetu found verified home cooks within 2 km who make the food you want — book one for a
          single dinner or a monthly <span className="cite-chip">dabba</span>, with menu, ratings,
          and price upfront.
        </p>

        {/* Cook rows */}
        <div
          className="space-y-2 border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          <CookRow n="01" name="Lakshmi R." detail="South Indian · 0.8 km" status="available" />
          <CookRow n="02" name="Farida K." detail="Mughlai · 1.4 km" status="top" />
          <CookRow n="03" name="Ramesh P." detail="North Indian · 2.1 km" status="trial" />
        </div>
      </div>
    </div>
  );
}

function CookRow({
  n,
  name,
  detail,
  status,
}: {
  n: string;
  name: string;
  detail: string;
  status: "available" | "top" | "trial";
}) {
  const badge = {
    available: {
      label: "Available",
      color: "var(--teal-700)",
      bg: "var(--teal-50)",
      border: "rgba(105,130,105,0.3)",
    },
    top: {
      label: "Top rated",
      color: "var(--accent-700)",
      bg: "var(--accent-50)",
      border: "rgba(170,86,86,0.3)",
    },
    trial: {
      label: "Free trial",
      color: "var(--slate-600)",
      bg: "var(--bone-200)",
      border: "rgba(185,155,107,0.4)",
    },
  }[status];
  return (
    <div className="flex items-center gap-3 py-1.5">
      <span
        className="text-[10px] tracking-[0.05em] text-fg4"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {n}
      </span>
      <span
        className="text-[14px] tracking-[-0.005em] text-fg1"
        style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
      >
        {name}
      </span>
      <span
        className="text-[11px] text-fg3"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {detail}
      </span>
      <span
        className="ml-auto rounded-full border px-2 py-0.5 text-[10px] font-medium"
        style={{
          color: badge.color,
          background: badge.bg,
          borderColor: badge.border,
        }}
      >
        {badge.label}
      </span>
    </div>
  );
}
