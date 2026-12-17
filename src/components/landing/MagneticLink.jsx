import { Link } from 'react-router-dom';
import { Arrow } from './Brand';

export default function MagneticLink({ children, to, href, className = '', light = false }) {
  const Element = href ? 'a' : Link;
  function move(event) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.07;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.14;
    event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }
  return <Element {...(href ? { href } : { to })} className={`df-button ${light ? 'df-button-light' : ''} ${className}`}
    onPointerMove={move} onPointerLeave={event => { event.currentTarget.style.transform = ''; }}>
    <span>{children}</span><span className="df-button-arrow"><Arrow /></span>
  </Element>;
}
