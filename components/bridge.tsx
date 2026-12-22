// Shown until the 3D bridge has loaded, and in browsers without WebGL.
export function DrawnBridge() {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" fill="none" className="drawn-bridge absolute inset-x-0 bottom-0 h-[42%] w-full">
      {[260, 640, 1020].map((x) => (
        <g key={x}>
          {[36, 72, 108, 144, 180].flatMap((d, i) => [-1, 1].map((s) => (
            <line key={`${d}${s}`} x1={x} y1={88 - i * 16} x2={x + s * d} y2={240} stroke="var(--color-blue)" strokeOpacity={0.5} vectorEffect="non-scaling-stroke" />
          )))}
          <line x1={x} y1={8} x2={x} y2={300} stroke="#fff" strokeWidth={5} vectorEffect="non-scaling-stroke" />
        </g>
      ))}
      <line x1={0} y1={240} x2={1200} y2={240} stroke="#fff" strokeWidth={3} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
