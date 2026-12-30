import type { ReactNode } from "react";

/**
 * A drawn device around a picture or a recording. Its edges are sized from its own width, so it looks the
 * same at every size. The styles are under "Devices" in app/globals.css.
 */
export function Device({ kind, className = "", children }: { kind: "laptop" | "tablet" | "phone" | "tv"; className?: string; children: ReactNode }) {
  return (
    <span className={`device device-${kind} ${className}`}>
      <span className="device-body"><span className="device-screen">{children}</span></span>
      {(kind === "laptop" || kind === "tv") && <span className="device-base" aria-hidden="true" />}
    </span>
  );
}
