"use client";

import { useEffect, useRef } from "react";

const PHONE = "(max-width: 47.99rem)";

/**
 * A short screen recording without sound: public/work/<slug>-demo.mp4 (1600 x 1000) and <slug>-demo-phone.mp4,
 * each with a still picture of the same name in .webp. It plays while it is on screen. Visitors who ask for
 * reduced motion get the still picture and a play button.
 */
export function DemoVideo({ slug, label, phone = true }: { slug: string; label: string; phone?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const small = matchMedia(PHONE);
    const pick = () => {
      const file = `/work/${slug}-demo${phone && small.matches ? "-phone" : ""}`;
      if (v.getAttribute("src") === `${file}.mp4`) return;
      v.poster = `${file}.webp`;
      v.src = `${file}.mp4`;
    };
    pick();
    small.addEventListener("change", pick);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => small.removeEventListener("change", pick);
    let paused = false; // paused by us, not by the visitor
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (paused || !v.currentTime)) { paused = false; v.play().catch(() => {}); }
      else if (!e.isIntersecting && !v.paused) { paused = true; v.pause(); }
    }, { threshold: 0.35 });
    seen.observe(v);
    return () => { seen.disconnect(); small.removeEventListener("change", pick); };
  }, [slug, phone]);
  return <video ref={ref} className={`demo-video ${phone ? "demo-video-phone" : ""}`} aria-label={label} muted loop playsInline controls preload="none" />;
}
