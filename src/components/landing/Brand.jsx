export function FlowMark({ className = '' }) {
  return <svg className={className} viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
    {[0, 90, 180, 270].map(angle => <path key={angle} transform={`rotate(${angle} 20 20)`} d="M20 19C9 19 5 14 7 8c6-2 11 2 12 11h1Z" />)}
    <circle cx="20" cy="20" r="2.5" />
  </svg>;
}

export function Arrow({ diagonal = true, className = '' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'} />
  </svg>;
}

export function Brand() {
  return <span className="df-brand"><FlowMark /><span>DineFlow<span className="df-brand-dot">®</span></span></span>;
}
