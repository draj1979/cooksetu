import { Logo } from "@/components/Logo";
import { CookFinder } from "@/components/CookFinder";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  MapPin,
  Play,
  Shield,
  Star,
} from "@/components/Icons";

const NAV = [
  { label: "Find cooks", caret: true },
  { label: "How it works", caret: false },
  { label: "Pricing", caret: false },
  { label: "For cooks", caret: false },
  { label: "Cities", caret: true },
];

const TRUSTED = [
  { name: "Bengaluru", sub: "Live" },
  { name: "Mumbai", sub: "Live" },
  { name: "Delhi NCR", sub: "Live" },
  { name: "Hyderabad", sub: "Live" },
  { name: "Pune", sub: "Live" },
  { name: "Chennai", sub: "Soon" },
];

const FEATURES = [
  {
    n: "01 — Find",
    title: "A home cook near you, in minutes.",
    body: "Search by your locality and the cuisines you love. CookSetu shows verified home cooks within a couple of kilometres — with their menu, ratings, distance, and price right upfront, no haggling.",
  },
  {
    n: "02 — Taste",
    title: "Try a meal before you commit.",
    body: "Every cook is ID-verified, hygiene-checked, and reviewed by neighbours. Book a free trial dinner first, so you know the daal is exactly how you like it before you ever start a monthly plan.",
  },
  {
    n: "03 — Book",
    title: "One dinner, or every dinner.",
    body: "Book a cook for a single dinner party, a week, or a standing monthly dabba delivered fresh each evening. Pause, switch cooks, or change your menu anytime — no lock-in.",
  },
];

const DETAIL_ITEMS = [
  {
    Icon: MapPin,
    title: "Cooks who actually live nearby",
    body: "Hyperlocal matching by your locality and the cuisines you crave — so the daal arrives hot and the cook's commute is short.",
  },
  {
    Icon: Star,
    title: "Verified, rated, and tasted",
    body: "Every cook is ID-verified, hygiene-checked, and reviewed by neighbours — with a free trial meal before any monthly plan.",
  },
  {
    Icon: Calendar,
    title: "One meal or every meal",
    body: "Book for a single dinner party, a week, or a standing monthly dabba — change cooks, pause, or cancel whenever you like.",
  },
  {
    Icon: Shield,
    title: "Fair to cooks, clear to you",
    body: "Transparent per-meal and monthly pricing, cooks keep the bulk of it, and payments are secure and DPDP-aligned.",
  },
];

const TIERS = [
  {
    name: "Trial",
    price: "₹0",
    per: "",
    desc: "Try a cook, on us.",
    features: [
      "1 free trial meal",
      "Browse cooks near you",
      "Menus, ratings & prices",
      "In-app chat",
    ],
    cta: "Find a cook",
    variant: "secondary" as const,
  },
  {
    name: "Monthly",
    price: "from ₹4,999",
    per: "/ month",
    desc: "One cook, every day.",
    features: [
      "Daily fresh dabba from one cook",
      "Choose cuisine & schedule",
      "Pause or switch anytime",
      "Hygiene-checked cooks",
      "Priority support",
    ],
    cta: "Start a monthly plan",
    variant: "primary" as const,
    featured: true,
    pill: "Most popular",
  },
  {
    name: "Events",
    price: "Custom",
    per: "",
    desc: "Dinner parties & gatherings.",
    features: [
      "Book cooks for events",
      "Multi-cuisine spreads",
      "On-site cooking",
      "Headcount scaling",
      "Dedicated coordinator",
    ],
    cta: "Plan an event",
    variant: "dark" as const,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-bone text-fg2">
      {/* ═══ NAV ═══════════════════════════════════════════════ */}
      <nav className="sticky top-0 z-50 border-b border-transparent bg-bone/85 backdrop-blur-md" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6 md:px-10">
          <Logo size={32} />
          <div className="hidden items-center gap-6 md:flex">
            {NAV.map((l) => (
              <span
                key={l.label}
                className="flex cursor-pointer items-center gap-1 text-[14px] text-fg2 transition-colors hover:text-fg1"
              >
                {l.label}
                {l.caret && <ChevronDown size={13} />}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="focus-ring rounded-[6px] px-3 py-2 text-[14px] text-fg2 transition-colors hover:bg-slate-50 hover:text-fg1">
              Sign in
            </button>
            <button
              className="focus-ring rounded-[6px] px-4 py-2 text-[14px] font-medium text-bone transition-colors"
              style={{ background: "var(--slate-700)" }}
            >
              Find a cook
            </button>
          </div>
        </div>
      </nav>

      {/* ═══ HERO ══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-columns" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-20 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-10 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em]" style={{ color: "var(--teal-700)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-500)" }} />
              Ghar ka khana, on demand
            </div>
            <h1
              className="t-display text-[44px] md:text-[60px] lg:text-[72px]"
              style={{ textWrap: "balance" }}
            >
              A <span className="t-mark">home cook</span>
              <br />
              near you — for tonight,
              <br />
              or every night.
            </h1>
            <p className="mt-7 max-w-[540px] text-[17px] leading-[1.55] text-fg2 md:text-[18px]">
              CookSetu is the bridge to verified home cooks in your neighbourhood — book one for a
              single dinner or a daily dabba, with menus, ratings, and prices upfront, and a free
              trial meal first.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                className="focus-ring inline-flex items-center gap-2 rounded-[8px] px-6 py-3.5 text-[15px] font-medium text-white transition-colors"
                style={{ background: "var(--accent-700)" }}
              >
                Find a cook near you
                <ArrowRight size={16} />
              </button>
              <button
                className="focus-ring inline-flex items-center gap-2 rounded-[8px] border bg-white px-5 py-3.5 text-[15px] font-medium text-fg1 transition-colors hover:bg-slate-50"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <Play size={12} />
                How it works
                <ChevronRight size={14} />
              </button>
              <span className="text-[13px] text-fg3">Free trial meal · No card required</span>
            </div>
          </div>

          <div className="relative">
            <CookFinder />
          </div>
        </div>
      </section>

      {/* ═══ TRUSTED BY ═══════════════════════════════════════ */}
      <section className="border-y bg-bone-50" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10">
          <div className="text-center text-[12px] tracking-[-0.005em] text-fg3">
            <span className="text-fg1 font-medium">8,000 home cooks</span> serving fresh meals across
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {TRUSTED.map((f) => (
              <div key={f.name} className="flex items-baseline gap-2 opacity-70">
                <span
                  className="text-[18px] tracking-[-0.01em] text-fg1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-fg3">
                  {f.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ══════════════════════════════════════════ */}
      <section className="mx-auto max-w-[1240px] px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 max-w-[760px]">
          <span className="t-eyebrow">What CookSetu does</span>
          <h2
            className="mt-4 text-[36px] md:text-[48px]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400, color: "var(--fg1)", lineHeight: 1.08, letterSpacing: "-0.015em", textWrap: "balance" }}
          >
            Real home food, from a cook on your{" "}
            <span style={{ fontStyle: "italic", color: "var(--fg1)" }}>own street.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-fg2">
            Find a verified cook nearby, taste their food on a free trial, then book them for one
            dinner or every dinner — fresh, home-cooked, and far cheaper than living on delivery.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <article
              key={f.n}
              className="card-lift flex flex-col rounded-[14px] border bg-white p-7"
              style={{ borderColor: "var(--border)" }}
            >
              <div
                className="mb-5 text-[11px] font-medium uppercase tracking-[0.12em]"
                style={{ color: "var(--teal-700)" }}
              >
                {f.n}
              </div>
              <h3
                className="mb-3 text-[20px] leading-[1.2] tracking-[-0.01em]"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 600, color: "var(--fg1)" }}
              >
                {f.title}
              </h3>
              <p className="mb-5 text-[14px] leading-[1.6] text-fg2">{f.body}</p>

              {/* Inline mini-visual per feature */}
              {i === 0 && (
                <div
                  className="mt-auto rounded-[10px] border p-4"
                  style={{ borderColor: "var(--border)", background: "var(--bone-50)" }}
                >
                  <div
                    className="mb-2 text-[10px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: "var(--teal-700)" }}
                  >
                    ⌂ CookSetu · Koramangala
                  </div>
                  <div className="text-[13px] leading-[1.45] text-fg1">
                    &ldquo;6 verified cooks within 2 km · <span className="cite-chip">South Indian</span>{" "}
                    · from ₹120 a meal.&rdquo;
                  </div>
                </div>
              )}
              {i === 1 && (
                <div
                  className="mt-auto rounded-[10px] border bg-white p-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="text-[14px] leading-[1.55] text-fg1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Rated <span className="hl-yellow">4.9 by 120 neighbours</span> — and the first
                    meal is on us.
                    <sup
                      className="ml-0.5 inline-block rounded-[3px] px-1.5 align-super text-[9px] font-semibold text-white"
                      style={{ background: "var(--accent-700)", fontFamily: "var(--font-sans)" }}
                    >
                      4.9★
                    </sup>
                  </div>
                </div>
              )}
              {i === 2 && (
                <div
                  className="mt-auto flex items-start gap-2.5 rounded-[10px] border p-4"
                  style={{
                    borderColor: "var(--accent-100)",
                    background: "var(--accent-50)",
                  }}
                >
                  <span
                    className="shrink-0"
                    style={{ color: "var(--accent-700)" }}
                  >
                    <Calendar size={16} />
                  </span>
                  <div>
                    <div
                      className="mb-1 text-[12px] font-semibold leading-tight"
                      style={{ color: "var(--accent-700)" }}
                    >
                      Monthly dabba · set
                    </div>
                    <div
                      className="text-[11px] leading-[1.5]"
                      style={{ color: "var(--accent-700)" }}
                    >
                      Dinner, 7:30pm daily — pause anytime you travel.
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ═══ PRODUCT DETAIL — DARK ════════════════════════════ */}
      <section
        className="relative"
        style={{ background: "var(--slate-900)", color: "var(--fg-on-dark)" }}
      >
        <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-6 py-24 md:grid-cols-[1fr_1.05fr] md:gap-16 md:px-10 md:py-32">
          <div>
            <span
              className="text-[12px] font-medium uppercase tracking-[0.12em]"
              style={{ color: "var(--teal-300)" }}
            >
              How CookSetu works
            </span>
            <h2
              className="mt-4 text-[34px] md:text-[44px]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 400, color: "var(--fg-on-dark)", lineHeight: 1.08, letterSpacing: "-0.015em", textWrap: "balance" }}
            >
              One neighbourhood, every{" "}
              <span style={{ fontStyle: "italic", color: "var(--teal-300)" }}>kitchen,</span>{" "}
              within reach.
            </h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-[1.65]" style={{ color: "rgba(244,233,214,0.78)" }}>
              CookSetu is a bridge between the talented cook a few doors down and the family that
              just wants a hot, home-cooked meal — verified both ways, priced fairly, and as flexible
              as your week.
            </p>

            <div className="mt-9 grid gap-5">
              {DETAIL_ITEMS.map((d) => (
                <div key={d.title} className="flex gap-4">
                  <div
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px]"
                    style={{ background: "rgba(105,130,105,0.26)", color: "var(--teal-300)" }}
                  >
                    <d.Icon size={18} />
                  </div>
                  <div>
                    <h4 className="mb-1 text-[15px] font-semibold" style={{ color: "var(--fg-on-dark)" }}>
                      {d.title}
                    </h4>
                    <p className="text-[14px] leading-[1.55]" style={{ color: "rgba(244,233,214,0.72)" }}>
                      {d.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product shot */}
          <div
            className="overflow-hidden rounded-[14px] border bg-white text-fg2"
            style={{
              borderColor: "rgba(255,255,255,0.08)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
            }}
          >
            <div
              className="flex items-center gap-1.5 border-b px-4 py-2.5"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
            </div>
            <div className="p-6 md:p-7">
              <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--teal-700)" }}>
                <span
                  className="text-[14px] leading-none"
                  style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--accent-700)", letterSpacing: 0, textTransform: "none" }}
                >
                  ⌂
                </span>
                Cook · 0.8 km away
              </div>
              <h4
                className="mb-3 text-[18px] leading-[1.3] tracking-[-0.01em]"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 600, color: "var(--fg1)" }}
              >
                Lakshmi R. · South Indian home cook
              </h4>
              <p className="mb-4 text-[14px] leading-[1.6] text-fg2">
                Lakshmi cooks{" "}
                <span className="hl-yellow">
                  authentic Tamil meals six days a week within your locality
                </span>{" "}
                — ID-verified, hygiene-checked, and rated 4.9 by 120 neighbours. Free trial meal
                before you subscribe.
              </p>
              <div className="mb-5 flex flex-wrap gap-1.5">
                {["4.9 ★ (120)", "Koramangala", "₹6,000/mo"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border bg-bone px-2 py-0.5 text-[10px] text-fg3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="space-y-2 border-t pt-3" style={{ borderColor: "var(--border)" }}>
                {[
                  { n: "01", title: "Trial meal", badge: "Free", color: "var(--teal-700)", bg: "var(--teal-50)", border: "rgba(105,130,105,0.3)" },
                  { n: "02", title: "Monthly dabba", badge: "₹6,000", color: "var(--accent-700)", bg: "var(--accent-50)", border: "rgba(170,86,86,0.3)" },
                ].map((r) => (
                  <div key={r.n} className="flex items-center gap-3 py-1.5">
                    <span
                      className="text-[10px] tracking-[0.05em] text-fg4"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {r.n}
                    </span>
                    <span
                      className="text-[14px] text-fg1"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {r.title}
                    </span>
                    <span
                      className="ml-auto rounded-full border px-2 py-0.5 text-[10px] font-medium"
                      style={{
                        color: r.color,
                        background: r.bg,
                        borderColor: r.border,
                      }}
                    >
                      {r.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ QUOTE ═════════════════════════════════════════════ */}
      <section className="mx-auto max-w-[1240px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid items-start gap-12 md:grid-cols-[260px_1fr] md:gap-16">
          <div>
            <div
              className="mb-4 grid h-12 w-12 place-items-center rounded-full text-[14px] font-semibold text-white"
              style={{ background: "var(--slate-700)" }}
            >
              PM
            </div>
            <div className="text-[15px] font-semibold text-fg1">Priya Menon</div>
            <div className="text-[13px] text-fg3">Working professional</div>
            <div className="text-[13px]" style={{ color: "var(--teal-700)" }}>
              Bengaluru
            </div>
          </div>
          <p
            className="text-[24px] leading-[1.45] md:text-[28px]"
            style={{ fontFamily: "var(--font-display)", color: "var(--fg1)", letterSpacing: "-0.005em", textWrap: "pretty" }}
          >
            I&apos;d just moved to a new neighbourhood and was living on Swiggy — expensive, and
            nothing like home food. CookSetu matched me with Lakshmi two streets away; I did a free
            trial dinner, loved it, and now she sends a fresh dabba every evening for less than I was
            spending on delivery. It honestly feels like having a cook in the family.
          </p>
        </div>
      </section>

      {/* ═══ PRICING ═══════════════════════════════════════════ */}
      <section
        className="mx-auto max-w-[1240px] border-t px-6 py-24 md:px-10 md:py-32"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="mb-14 max-w-[760px]">
          <span className="t-eyebrow">Pricing</span>
          <h2
            className="mt-4 text-[36px] md:text-[48px]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400, color: "var(--fg1)", lineHeight: 1.08, letterSpacing: "-0.015em", textWrap: "balance" }}
          >
            Plans for one good meal, or a{" "}
            <span style={{ fontStyle: "italic" }}>year of them.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-fg2">
            No subscription lock-in — pause, switch cooks, or cancel anytime. Payments are secure
            and DPDP-aligned.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => {
            const featured = t.featured;
            return (
              <div
                key={t.name}
                className="card-lift relative flex flex-col rounded-[14px] border bg-white p-7 md:p-8"
                style={{
                  borderColor: featured ? "var(--slate-700)" : "var(--border)",
                  boxShadow: featured
                    ? "0 12px 32px rgba(37,26,18,0.13), 0 2px 6px rgba(37,26,18,0.06)"
                    : undefined,
                }}
              >
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-[14px] font-semibold tracking-[-0.005em] text-fg1">
                    {t.name}
                  </span>
                  {t.pill && (
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-white"
                      style={{ background: "var(--accent-500)" }}
                    >
                      {t.pill}
                    </span>
                  )}
                </div>
                <div className="mb-3 flex items-baseline gap-2">
                  <span
                    className="text-[40px] tracking-[-0.02em]"
                    style={{ fontFamily: "var(--font-display)", color: "var(--fg1)", lineHeight: 1 }}
                  >
                    {t.price}
                  </span>
                  {t.per && (
                    <span className="text-[13px] text-fg3">{t.per}</span>
                  )}
                </div>
                <p className="mb-6 text-[14px] leading-[1.55] text-fg2">{t.desc}</p>
                <ul className="mb-7 space-y-2.5 text-[14px] text-fg2">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span style={{ color: "var(--teal-700)" }} className="mt-1 shrink-0">
                        <Check size={14} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`focus-ring mt-auto rounded-[8px] px-5 py-3 text-[14px] font-medium transition-colors`}
                  style={
                    t.variant === "primary"
                      ? { background: "var(--accent-700)", color: "white" }
                      : t.variant === "dark"
                        ? { background: "var(--slate-700)", color: "var(--bone)" }
                        : {
                            background: "white",
                            color: "var(--fg1)",
                            border: "1px solid var(--border-strong)",
                          }
                  }
                >
                  {t.cta}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══ CLOSING CTA ═══════════════════════════════════════ */}
      <section
        className="relative"
        style={{ background: "var(--slate-900)", color: "var(--fg-on-dark)" }}
      >
        <div className="mx-auto max-w-[1240px] px-6 py-24 text-center md:px-10 md:py-32">
          <h2
            className="mx-auto max-w-[760px] text-[44px] md:text-[64px]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400, color: "var(--fg-on-dark)", lineHeight: 1.05, letterSpacing: "-0.015em", textWrap: "balance" }}
          >
            Home-cooked, from{" "}
            <span style={{ fontStyle: "italic", color: "var(--accent-500)" }}>two streets away.</span>
          </h2>
          <p
            className="mx-auto mt-5 max-w-[520px] text-[17px] leading-[1.55]"
            style={{ color: "rgba(244,233,214,0.72)" }}
          >
            Start with a free trial meal. No card required. Find a verified cook near you today.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              className="focus-ring inline-flex items-center gap-2 rounded-[8px] px-7 py-4 text-[15px] font-medium text-white"
              style={{ background: "var(--accent-700)" }}
            >
              Find a cook near you
              <ArrowRight size={16} />
            </button>
            <button
              className="focus-ring inline-flex items-center gap-2 rounded-[8px] border px-6 py-4 text-[15px] font-medium"
              style={{
                borderColor: "rgba(244,233,214,0.28)",
                color: "var(--fg-on-dark)",
              }}
            >
              Become a cook
            </button>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ════════════════════════════════════════════ */}
      <footer
        className="border-t"
        style={{ background: "var(--slate-950)", color: "var(--fg-on-dark)", borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] md:px-10">
          <div>
            <Logo size={28} inverse />
            <p className="mt-4 max-w-[300px] text-[13px] leading-[1.6]" style={{ color: "rgba(244,233,214,0.6)" }}>
              The bridge to verified home cooks in your neighbourhood — fresh, home-cooked meals for
              a night or for good.
            </p>
          </div>
          {[
            { h: "Product", items: ["Find a cook", "Free trial", "Monthly dabba", "Event catering", "Changelog"] },
            { h: "For cooks", items: ["Become a cook", "Earnings", "Cook app", "Hygiene standards", "Community"] },
            { h: "Cities", items: ["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Pune"] },
            { h: "Company", items: ["About", "Customers", "Careers", "Contact"] },
          ].map((col) => (
            <div key={col.h}>
              <div
                className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: "rgba(244,233,214,0.55)" }}
              >
                {col.h}
              </div>
              <ul className="space-y-2 text-[13px]">
                {col.items.map((i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="transition-colors"
                      style={{ color: "rgba(244,233,214,0.8)" }}
                    >
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="border-t"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-3 px-6 py-5 text-[12px] md:flex-row md:items-center md:px-10" style={{ color: "rgba(244,233,214,0.55)" }}>
            <span>© {new Date().getFullYear()} CookSetu, Inc. · Every cook is ID-verified and hygiene-checked; meals are prepared in home kitchens.</span>
            <div className="flex gap-5">
              <a href="#">Terms</a>
              <a href="#">Privacy</a>
              <a href="#">DPA</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
