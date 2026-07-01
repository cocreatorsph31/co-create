export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`logo-glow font-display text-lg font-bold tracking-tight ${className}`}
    >
      <span className="logo-gradient">Co·Create</span>
      <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle shadow-glow" />
    </span>
  );
}
