import { categories } from "@/content/portfolio";
import { Mark } from "@/components/brand";

const at = (i: number, r: number) => {
  const a = (i / categories.length) * Math.PI * 2 - Math.PI / 2;
  return [Math.round(320 + Math.cos(a) * r), Math.round(320 + Math.sin(a) * r)];
};

/** Nine kinds of system around one business. Decorative: the list beside it holds the content. */
export function SystemMap() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[36rem]" aria-hidden="true">
      <div data-dial className="dial absolute inset-0">
      <svg viewBox="0 0 640 640" className="absolute inset-0 size-full" fill="none">
        <circle cx="320" cy="320" r="250" stroke="var(--color-steel)" />
        <circle cx="320" cy="320" r="160" stroke="var(--color-steel)" strokeDasharray="2 9" className="orbit" />
        {categories.map((c, i) => {
          const [x, y] = at(i, 250);
          return (
            <g key={c.name}>
              <path d={`M320 320L${x} ${y}`} stroke="var(--color-steel)" />
              <path d={`M${x} ${y}L320 320`} pathLength={100} className="signal" style={{ animationDelay: `${-i * 1.37}s` }} />
            </g>
          );
        })}
      </svg>
      {categories.map(({ name, icon: Icon }, i) => {
        const [x, y] = at(i, 250);
        return (
          <div key={name} data-node className="node" style={{ left: `${x / 6.4}%`, top: `${y / 6.4}%` }}>
            <Icon className="node-icon size-[46%]" strokeWidth={1.5} />
          </div>
        );
      })}
      </div>
      <span className="ripple" />
      <div className="absolute left-1/2 top-1/2 hub grid size-[25%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full">
        <Mark className="w-[56%]" />
      </div>
    </div>
  );
}
