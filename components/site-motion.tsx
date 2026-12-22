"use client";

import { useEffect } from "react";

// The page is complete without this. The 3D code loads after the first paint.
export function SiteMotion() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    import("@/lib/motion").then((m) => { if (!gone) stop = m.startMotion(); });
    return () => { gone = true; stop?.(); };
  }, []);
  return null;
}
