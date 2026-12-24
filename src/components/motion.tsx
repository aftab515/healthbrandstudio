import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

/** Inline style carrying the stagger index used by the motion rules in styles.css. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Splits a heading into words that slide up one after another.
 * Put punctuation inside the emphasised span, so that it can't wrap away from its word.
 */
export function Words({ children }: { children: ReactNode }) {
  let i = 0;
  const split = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === "string") {
        return child.split(/(\s+)/).map((part, k) =>
          !part || /^\s+$/.test(part) ? (
            part && " "
          ) : (
            <span key={k} className="word">
              <span style={stagger(i++)}>{part}</span>
            </span>
          ),
        );
      }
      if (isValidElement(child)) {
        const el = child as ReactElement<{ children?: ReactNode }>;
        return cloneElement(el, undefined, split(el.props.children));
      }
      return child;
    });
  return <>{split(children)}</>;
}

/** Runs all scroll-driven motion on a page. Everything stays visible without JS or with reduced motion. */
export function usePageMotion() {
  useEffect(() => {
    if (reducedMotion()) return;
    const root = document.documentElement;
    const timers: number[] = [];

    // Simple reveals: tag existing elements, then untag them so their own hover transitions work.
    const targets = new Set<HTMLElement>();
    document
      .querySelectorAll("main section:not(:first-of-type), footer")
      .forEach((sec) =>
        sec
          .querySelectorAll<HTMLElement>("h2 + p, [class*='grid-cols'] > *, [data-reveal]")
          .forEach((el) => {
            if (el.closest("[data-carousel], [data-seq], [data-still]")) return;
            if (el.parentElement?.closest(".reveal")) return;
            targets.add(el);
            el.classList.add("reveal");
          }),
      );
    targets.forEach((el) => {
      const idx = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.setProperty("--reveal-delay", `${Math.min(idx, 6) * 80}ms`);
    });

    // Sequences: children animate one by one once the parent scrolls into view.
    const sequences = document.querySelectorAll<HTMLElement>("main h2, [data-seq]");
    sequences.forEach((el) => {
      if (el.dataset["seq"] === undefined) return;
      Array.from(el.children).forEach((c, i) =>
        (c as HTMLElement).style.setProperty("--i", String(i)),
      );
    });
    root.classList.add("motion");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          if (targets.has(el)) {
            el.classList.add("is-visible");
            timers.push(
              window.setTimeout(() => el.classList.remove("reveal", "is-visible"), 1500),
            );
          } else {
            el.classList.add("in");
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    targets.forEach((el) => io.observe(el));
    sequences.forEach((el) => io.observe(el));

    // Scroll-linked values, written once per frame.
    const tracked = Array.from(document.querySelectorAll<HTMLElement>("[data-track]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty("--scroll", String(max > 0 ? window.scrollY / max : 0));
      const rects = tracked.map((el) => el.getBoundingClientRect());
      rects.forEach((r, i) => {
        if (r.bottom < -vh || r.top > vh * 2) return;
        const mode = tracked[i]!.dataset["track"];
        // "fill": 0 to 1 as a reading line at 65% of the screen passes over the element.
        // "drift": -1 to 1 as the element crosses the screen.
        const v =
          mode === "fill"
            ? (vh * 0.65 - r.top) / r.height
            : ((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)) * -1;
        const min = mode === "fill" ? 0 : -1;
        tracked[i]!.style.setProperty("--p", Math.min(1, Math.max(min, v)).toFixed(4));
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      targets.forEach((el) => el.classList.remove("reveal", "is-visible"));
      root.classList.remove("motion");
      root.style.removeProperty("--scroll");
    };
  }, []);
}

/** Counts seconds while the element is on screen, so mock-ups only play when they can be seen. */
export function usePlayback(ref: { current: HTMLElement | null }, start: number, length: number) {
  const [t, setT] = useState(start);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e?.isIntersecting) id = window.setInterval(() => setT((v) => (v + 1) % (length + 1)), 1000);
    });
    io.observe(el);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [ref, length]);
  return t;
}
