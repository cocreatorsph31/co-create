export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" aria-label="Co-Create home" className={className}>
      <span className="logo-glow font-display text-lg font-bold tracking-tight">
        <span className="logo-gradient">Co•Create</span>
      </span>
    </a>
  );
}
