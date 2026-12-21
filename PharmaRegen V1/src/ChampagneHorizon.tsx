export function ChampagneHorizon({ className = '' }: { className?: string }) {
  return <div className={className ? `champagne ${className}` : 'champagne'} aria-hidden="true" />
}
