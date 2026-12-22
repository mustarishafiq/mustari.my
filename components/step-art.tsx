// One small drawing per working step. Lines draw themselves when the step is reached.
const art = [
  // Understand: find the one thing that matters among many
  <g key="0">
    {[[14, 20], [34, 60], [22, 44], [96, 18], [108, 52], [84, 66], [58, 12]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="var(--color-steel)" />)}
    <circle cx="60" cy="40" r="5" fill="#fff" />
    <circle className="ink" pathLength={1} cx="60" cy="40" r="20" />
    <path className="ink" pathLength={1} d="M74 54l18 18" />
  </g>,
  // Define: write it down
  <g key="1">
    <path className="ink" pathLength={1} d="M30 6h46l14 14v54H30z" />
    <path className="ink late" pathLength={1} d="M42 30h34" /><path className="ink later" pathLength={1} d="M42 44h34" /><path className="ink last" pathLength={1} d="M42 58h20" />
  </g>,
  // Deliver: pieces arrive on the track
  <g key="2">
    <path className="ink" pathLength={1} d="M4 66h112" />
    <rect className="piece" x="14" y="42" width="24" height="24" /><rect className="piece late" x="48" y="42" width="24" height="24" /><rect className="piece later" x="82" y="42" width="24" height="24" />
  </g>,
  // Verify: checked with the people who use it
  <g key="3">
    <circle className="ink" pathLength={1} cx="60" cy="40" r="32" />
    <path className="ink later" pathLength={1} d="M45 41l11 11 20-24" style={{ stroke: "#fff", strokeWidth: 5 }} />
  </g>,
  // Hand over: the light moves from one side to the other
  <g key="4">
    <circle className="ink" pathLength={1} cx="24" cy="40" r="18" /><circle className="ink late" pathLength={1} cx="96" cy="40" r="18" />
    <path className="ink later" pathLength={1} d="M42 40h36" />
    <circle className="handed" cx="24" cy="40" r="7" fill="#fff" />
  </g>,
];

export function StepArt({ step }: { step: number }) {
  return <svg viewBox="0 0 120 80" className="step-art h-20 w-[7.5rem]" fill="none" aria-hidden="true">{art[step]}</svg>;
}
