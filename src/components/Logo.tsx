export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-lg font-bold tracking-tight text-foreground ${className}`}
    >
      Co
      <span className="text-gradient">·</span>
      Create
      <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle shadow-glow" />
    </span>
  );
}
