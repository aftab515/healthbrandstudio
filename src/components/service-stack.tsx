import { type ReactNode } from "react";
import dentalClinic from "@/assets/dental-clinic.webp";
import { Clip } from "@/components/clip";
import { stagger } from "@/components/motion";
import type { Service } from "@/lib/services";

const LOOKS = [
  { panel: "bg-emerald text-paper", chip: "border-paper/25", accent: "text-gold" },
  { panel: "bg-sand text-ink", chip: "border-ink/20", accent: "text-emerald" },
  { panel: "bg-gold text-ink", chip: "border-ink/25", accent: "text-emerald-deep" },
  { panel: "bg-emerald-deep text-paper", chip: "border-paper/25", accent: "text-gold" },
  { panel: "bg-mint text-ink", chip: "border-ink/20", accent: "text-emerald" },
  { panel: "bg-ink text-paper", chip: "border-paper/25", accent: "text-gold" },
];

/** Full-width service panels that pile up on each other like a deck of cards while scrolling. */
export function ServiceStack({ services, ask }: { services: Service[]; ask: (s: string) => string }) {
  return (
    <div data-still className="flex flex-col gap-5 sm:gap-6">
      {services.map((s, k) => {
        const look = LOOKS[k % LOOKS.length]!;
        return (
          <article key={s.n} style={stagger(k)} className={`stack-panel ${look.panel}`}>
            <div className="flex min-w-0 flex-col">
              <span className={`font-mono text-xs ${look.accent}`}>{s.n} / 06</span>
              <h3 className="mt-3 font-display text-[1.75rem] font-light leading-[1.05] tracking-tight text-balance sm:text-5xl lg:mt-5 lg:text-6xl">
                {s.t}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-1.5 sm:gap-2 lg:mt-8">
                {s.i.map((x) => (
                  <li
                    key={x}
                    className={`rounded-full border px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-[13px] ${look.chip}`}
                  >
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 text-sm font-medium">
                <a href={`${import.meta.env.BASE_URL}services/${s.slug}/`} className="group inline-flex items-center gap-2">
                  <span className="link-line">
                    About this service<span className="sr-only">: {s.t}</span>
                  </span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </a>
                <a href={ask(s.t)} target="_blank" rel="noreferrer" className="link-line opacity-80">
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            <div aria-hidden className="relative h-40 min-w-0 overflow-hidden rounded-2xl sm:h-64 lg:h-full lg:rounded-3xl">
              {VISUALS[k]}
            </div>
          </article>
        );
      })}
    </div>
  );
}

const WEEK = ["Reel", "", "Post", "", "Story", "", "", "", "Carousel", "", "Reel", "", "Q&A", "", "", "Post", "", "Reel", "", "Story", ""];

const VISUALS: ReactNode[] = [
  // 01 Social media: a filled content calendar
  <div className="grid h-full grid-cols-7 grid-rows-3 gap-1.5 bg-paper/10 p-3 sm:gap-2.5 sm:p-5">
    {WEEK.map((tag, i) => (
      <span
        key={i}
        style={stagger(i)}
        className={`flex min-w-0 items-end rounded-lg p-1 text-[7px] font-medium sm:rounded-xl sm:p-2 sm:text-[11px] ${tag ? `pulse-cell ${i % 4 ? "bg-mint" : "bg-gold"} text-ink` : "bg-paper/10"}`}
      >
        <span className="truncate">{tag}</span>
      </span>
    ))}
  </div>,
  // 02 Personal branding: the doctor on camera with a name title
  <>
    <Clip name="explain" focus="50% 18%" />
    <div className="absolute bottom-3 left-3 rounded-xl bg-paper px-4 py-2.5 text-ink shadow-xl sm:bottom-6 sm:left-6 sm:px-5 sm:py-3">
      <p className="font-display text-base sm:text-2xl">Your name here</p>
      <p className="text-[11px] text-ink-soft sm:text-[13px]">Specialist · Educator</p>
    </div>
  </>,
  // 03 Content creation: a fan of posts
  <div className="fan">
    {[
      ["bg-paper", "Myths vs facts"],
      ["bg-emerald text-paper", "Know the signs"],
      ["bg-mint", "Before your first visit"],
    ].map(([c, t], i) => (
      <div key={t} style={stagger(i - 1)} className={`fan-card ${c}`}>
        <span className="h-0.5 w-8 bg-gold-deep" />
        <p className="font-display text-sm leading-[1.05] sm:text-2xl">{t}</p>
      </div>
    ))}
  </div>,
  // 04 Video: footage above an edit timeline
  <div className="flex h-full flex-col gap-2 bg-paper/10 p-2 sm:gap-3 sm:p-4">
    <div className="min-h-0 flex-1 overflow-hidden rounded-xl">
      <Clip name="consult" focus="50% 22%" />
    </div>
    <div className="relative flex h-6 shrink-0 gap-1 sm:h-12 sm:gap-1.5">
      {[4, 6, 3, 5, 7, 3, 4].map((w, i) => (
        <span key={i} style={{ flex: w }} className={`rounded sm:rounded-md ${["bg-gold", "bg-mint", "bg-sand"][i % 3]}`} />
      ))}
      <span className="playhead absolute -inset-y-1 left-0 w-full">
        <span className="block h-full w-0.5 rounded bg-paper shadow-[0_0_0_1px_var(--ink)]" />
      </span>
    </div>
  </div>,
  // 05 Brand identity: the space and its colours
  <>
    <img src={dentalClinic} alt="" width={1280} height={896} loading="lazy" className="size-full object-cover" />
    <div className="absolute inset-x-3 bottom-3 grid h-10 grid-cols-5 overflow-hidden rounded-xl shadow-xl sm:inset-x-6 sm:bottom-6 sm:h-20 sm:rounded-2xl">
      {["bg-emerald-deep", "bg-emerald", "bg-gold", "bg-sand", "bg-paper"].map((c) => (
        <span key={c} className={c} />
      ))}
    </div>
  </>,
  // 06 Advertising: a sponsored post
  <div className="grid h-full place-items-center bg-paper/10 p-3 sm:p-6">
    <div className="grid h-full w-full max-w-[420px] grid-cols-[1fr_1.1fr] overflow-hidden rounded-2xl bg-paper text-ink shadow-2xl">
      <div className="min-h-0 overflow-hidden">
        <Clip name="phone" focus="50% 20%" />
      </div>
      <div className="flex min-w-0 flex-col justify-between p-3 sm:p-5">
        <div>
          <p className="text-[11px] font-medium sm:text-sm">Your clinic</p>
          <p className="text-[9px] text-ink-soft sm:text-xs">Sponsored</p>
        </div>
        <p className="font-display text-base leading-[1.1] sm:text-3xl">Care, clearly explained.</p>
        <span className="rounded-full bg-emerald py-1.5 text-center text-[10px] text-paper sm:py-2.5 sm:text-xs">Send message</span>
      </div>
    </div>
  </div>,
];
