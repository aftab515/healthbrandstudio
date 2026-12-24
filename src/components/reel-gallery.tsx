import { useEffect, useRef, type PointerEvent } from "react";
import { Clip, type ClipName } from "@/components/clip";

const REELS: { clip: ClipName; tag: string; title: string }[] = [
  { clip: "explain", tag: "Health education", title: "Child fever: what parents should know" },
  { clip: "consult", tag: "Doctor Q&A", title: "Questions patients ask every day" },
  { clip: "clinic", tag: "Clinic introduction", title: "Welcome to our clinic" },
  { clip: "phone", tag: "Social media", title: "Replies that patients understand" },
  { clip: "desk", tag: "Content planning", title: "One topic, a month of content" },
  { clip: "call", tag: "Awareness", title: "When should you call your doctor?" },
];
const CARDS = [...REELS, ...REELS];

/** Places a card on the inside of a curved wall. x is its distance from the centre in card steps. */
const place = (x: number) =>
  `translate(-50%, 0) translateX(calc(var(--step) * ${x.toFixed(4)})) translateZ(${(Math.min(16, x * x) * 22).toFixed(1)}px) rotateY(${(-x * 11).toFixed(2)}deg)`;

const wrap = (x: number) => {
  const n = CARDS.length;
  return ((((x + n / 2) % n) + n) % n) - n / 2;
};

/** Endless curved row of playing reels. Drifts by itself, speeds up on scroll and can be dragged. */
export function ReelGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, on: false, speed: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(el.children) as HTMLElement[];
    let pos = 0;
    let frame = 0;
    let last = 0;
    let scrollY = window.scrollY;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const d = drag.current;
      d.speed += (window.scrollY - scrollY) * 0.0035;
      scrollY = window.scrollY;
      pos += (d.on ? 0 : 0.22 * dt) + d.speed * (d.on ? 1 : dt * 4);
      d.speed = d.on ? 0 : d.speed * Math.exp(-3 * dt);
      cards.forEach((c, i) => {
        const x = wrap(i - pos);
        c.style.transform = place(x);
        // Hide the card at the moment it jumps from one end to the other.
        c.style.visibility = Math.abs(x) > CARDS.length / 2 - 0.6 ? "hidden" : "visible";
      });
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e?.isIntersecting) {
        last = performance.now();
        scrollY = window.scrollY;
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.on) return;
    const step = (ref.current?.children[0] as HTMLElement | undefined)?.offsetWidth ?? 240;
    d.speed -= (e.clientX - d.x) / (step * 1.08);
    d.x = e.clientX;
  };
  const release = () => {
    drag.current.on = false;
  };

  return (
    <div className="gallery" role="img" aria-label="Example healthcare reels playing side by side">
      <div
        ref={ref}
        className="gallery-track"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, on: true, speed: 0 };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
      >
        {CARDS.map((r, i) => (
          <div key={i} className="gallery-card" style={{ transform: place(wrap(i)) }}>
            <Clip name={r.clip} eager />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/10 via-45% to-transparent" />
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-gold">{r.tag}</p>
              <p className="mt-1.5 font-display text-[17px] leading-[1.15] text-paper sm:text-xl">
                {r.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
