"use client";

import { useEffect, useRef } from "react";

/**
 * A short screen recording without sound: public/work/<file>.mp4, with a still picture of the same name in .webp.
 * Nothing is downloaded until it is near the screen, so one that is hidden costs nothing. It plays while it is on
 * screen. Visitors who ask for reduced motion get the still picture and a play button.
 */
export function DemoVideo({ file, label }: { file: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      v.poster = `/work/${file}.webp`;
      v.src = `/work/${file}.mp4`;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) seen.observe(v);
    }, { rootMargin: "50% 0px" });
    let paused = false; // paused by us, not by the visitor
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (paused || !v.currentTime)) { paused = false; v.play().catch(() => {}); }
      else if (!e.isIntersecting && !v.paused) { paused = true; v.pause(); }
    }, { threshold: 0.35 });
    near.observe(v);
    return () => { near.disconnect(); seen.disconnect(); };
  }, [file]);
  return <video ref={ref} aria-label={label} muted loop playsInline controls preload="none" />;
}
