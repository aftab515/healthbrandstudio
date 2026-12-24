import { useEffect, useRef, useState } from "react";

const videos = import.meta.glob<string>("../assets/clips/*.mp4", { eager: true, import: "default" });
const posters = import.meta.glob<string>("../assets/clips/*.webp", {
  eager: true,
  import: "default",
});

export type ClipName = "explain" | "call" | "consult" | "clinic" | "phone" | "desk";

/**
 * A silent looping clip. It loads and plays only while on screen.
 * The still stays underneath until the first frame is drawn, and with reduced motion.
 */
export function Clip({
  name,
  className = "",
  focus = "50% 50%",
  eager = false,
}: {
  name: ClipName;
  className?: string;
  /** Part of the picture to keep in view when it is cropped, as a CSS object-position. */
  focus?: string;
  /** Set for clips at the top of a page, so their still loads right away. */
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    const onTime = () => el.currentTime > 0 && setReady(true);
    el.addEventListener("timeupdate", onTime);
    const io = new IntersectionObserver(([e]) => {
      // A browser may refuse autoplay (e.g. low power mode). The still stays, which is fine.
      if (e?.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener("timeupdate", onTime);
    };
  }, []);
  const fit = "absolute inset-0 size-full object-cover";
  return (
    <div aria-hidden className={`overflow-hidden ${className || "relative size-full"}`}>
      <img
        src={posters[`../assets/clips/${name}.webp`]}
        alt=""
        width={432}
        height={768}
        loading={eager ? "eager" : "lazy"}
        className={fit}
        style={{ objectPosition: focus }}
      />
      <video
        ref={ref}
        src={videos[`../assets/clips/${name}.mp4`]}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        className={`${fit} ${ready ? "" : "opacity-0"}`}
        style={{ objectPosition: focus }}
      />
    </div>
  );
}
