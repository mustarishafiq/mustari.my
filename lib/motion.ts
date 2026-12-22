import { createBridgeScene, type BridgeScene } from "./scene";

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);

/** Starts everything that moves on the home page. Returns a function that stops it. */
export function startMotion(): () => void {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const stop = new AbortController();
  const { signal } = stop;
  const observers: IntersectionObserver[] = [];
  const one = <T extends Element>(s: string) => document.querySelector<T>(s);
  const all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
  if (!still) root.classList.add("motion");

  // The crossing
  const crossing = one<HTMLElement>("[data-crossing]");
  const finale = one<HTMLElement>("[data-finale]");
  const canvas = one<HTMLCanvasElement>("[data-scene]");
  let bridge: BridgeScene | null = null;
  if (crossing && canvas) {
    try {
      bridge = createBridgeScene(canvas, still);
      root.classList.add("scene-on");
    } catch {
      // No WebGL: the drawn bridge behind the canvas stays visible.
    }
  }
  // Pointer position moves the camera, and shifts the portrait against it.
  if (!still && matchMedia("(hover: hover)").matches)
    addEventListener("pointermove", (e) => {
      const x = (e.clientX / innerWidth) * 2 - 1, y = (e.clientY / innerHeight) * 2 - 1;
      bridge?.setPointer(x, y);
      root.style.setProperty("--mx", x.toFixed(3));
      root.style.setProperty("--my", y.toFixed(3));
    }, { signal, passive: true });

  // Headings light up word by word as they are reached.
  const lights = all("[data-light]").map((el) => {
    if (!still && !el.dataset.split) {
      el.dataset.split = "1";
      const words = (el.textContent ?? "").split(" ");
      el.replaceChildren(...words.flatMap((w, i) => {
        const s = document.createElement("span");
        s.className = "word";
        s.textContent = w;
        return i ? [" ", s] : [s];
      }));
    }
    return { el, words: [...el.querySelectorAll<HTMLElement>(".word")] };
  });

  // The phone menu closes after a choice, a tap elsewhere or Escape.
  const menu = one<HTMLDetailsElement>("[data-menu]");
  if (menu) {
    document.addEventListener("click", (e) => {
      const t = e.target as Element;
      if (menu.open && (!menu.contains(t) || t.closest("a"))) menu.open = false;
    }, { signal });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
    }, { signal });
  }

  // Scroll-linked parts
  const stages = all("[data-stage]");
  const header = one<HTMLElement>("[data-header]");
  const tracks = all("[data-track]").map((el) => ({ el, stops: [...el.querySelectorAll<HTMLElement>("[data-stop]")] }));
  const systems = all("[data-system]");
  const nodes = all("[data-node]");
  const dial = one<HTMLElement>("[data-dial]");
  const years = one<HTMLElement>("[data-years]");
  const drifts = all("[data-drift]");
  const portrait = one<HTMLElement>("[data-portrait]");
  let shown = false;
  const stepItems = all("[data-step]");
  let active = -1;
  const select = (i: number) => {
    if (i === active) return;
    active = i;
    // Turn the dial so the current system faces the list.
    dial?.style.setProperty("--turn", `${90 - (360 / systems.length) * i}deg`);
    for (const set of [systems, nodes]) set.forEach((el, n) => el.classList.toggle("active", n === i));
  };

  let queued = false;
  function update() {
    queued = false;
    const vh = innerHeight;
    header?.classList.toggle("solid", scrollY > 24);
    if (stages.length) {
      // Each stage is centred when its middle meets the middle of the screen.
      const mids = stages.map((s) => { const r = s.getBoundingClientRect(); return r.top + Math.min(r.height, vh) / 2 - vh / 2; });
      let p = 0;
      for (let i = 0; i < mids.length - 1; i++) if (mids[i] <= 0) p = i + clamp(-mids[i] / (mids[i + 1] - mids[i]));
      const end = finale?.getBoundingClientRect();
      const ending = !!end && end.top < vh;
      const crossingNow = !!crossing && crossing.getBoundingClientRect().bottom > 0;
      if (end && ending) p = 4.5 + 0.5 * clamp((vh - end.top) / Math.min(end.height, vh * 1.2));
      const show = ending || crossingNow;
      if (show !== shown) bridge?.setVisible(show);
      if (show) bridge?.setProgress(p, !shown);
      shown = show;
      if (portrait && crossingNow) {
        const r = portrait.getBoundingClientRect();
        portrait.style.setProperty("--in", clamp((vh * 1.05 - r.top) / (vh * 0.75)).toFixed(4));
      }
    }
    root.style.setProperty("--page", clamp(scrollY / Math.max(root.scrollHeight - vh, 1)).toFixed(4));
    if (!still) {
      for (const { el, words } of lights) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const p = clamp((vh * 0.92 - r.top) / (vh * 0.42));
        words.forEach((w, i) => w.style.setProperty("--w", clamp(p * (words.length + 2) - i).toFixed(3)));
      }
      for (const d of drifts) {
        const r = d.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        d.style.setProperty("--d", ((vh - r.top) / (vh + r.height)).toFixed(4));
      }
    }
    for (const { el, stops } of tracks) {
      const r = el.getBoundingClientRect();
      const line = vh * 0.62;
      const p = still ? 1 : clamp((line - r.top) / r.height);
      el.style.setProperty("--p", p.toFixed(4));
      for (const s of stops) s.classList.toggle("lit", still || s.getBoundingClientRect().top < line);
      if (years && el.hasAttribute("data-career"))
        years.style.setProperty("--n", String(still ? 0 : Math.max(0, stops.filter((s) => s.classList.contains("lit")).length - 1)));
    }
    stepItems.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      // Side by side on wide screens, so later steps light a little later.
      const wait = innerWidth >= 1024 ? i * vh * 0.075 : 0;
      s.classList.toggle("lit", still || r.top + wait < vh * 0.78);
    });
    if (systems.length) {
      let best = 0, near = Infinity;
      systems.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (d < near) { near = d; best = i; }
      });
      select(best);
    }
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { signal, passive: true });
  addEventListener("resize", queue, { signal });
  update();
  systems.forEach((el, i) => el.addEventListener("pointerenter", () => select(i), { signal }));

  return () => {
    stop.abort();
    observers.forEach((o) => o.disconnect());
    bridge?.dispose();
    root.classList.remove("motion", "scene-on");
  };
}
