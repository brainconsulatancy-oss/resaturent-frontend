import { createElement, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiArrowUpRight, FiLogOut, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { Brand, FlowMark } from '../landing/Brand';
import { workspaces } from './navigation';

export default function WorkspaceSidebar({ role, restaurant, open, onClose }) {
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const sidebar = useRef(null);
  const closeButton = useRef(null);
  const navigate = useNavigate();
  const workspace = workspaces[role];

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    function keydown(event) {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
      if (event.key !== 'Tab') return;
      const focusable = [...sidebar.current.querySelectorAll('a[href],button:not(:disabled)')].filter(element => element.getClientRects().length);
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    document.addEventListener('keydown', keydown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', keydown); };
  }, [open, onClose]);

  async function handleLogout() {
    setLoggingOut(true);
    await logout();
    navigate('/login', { replace: true });
  }

  return <>
    {open && <button className="ws-nav-overlay" aria-label="Close navigation overlay" tabIndex="-1" type="button" onClick={onClose} />}
    <aside ref={sidebar} id="workspace-navigation" className={`ws-sidebar ${open ? 'is-open' : ''}`} aria-label={workspace.label}>
      <div className="ws-brand-row"><Link to="/welcome" className="ws-brand" aria-label="DineFlow website"><Brand /></Link><button ref={closeButton} type="button" className="ws-nav-close" aria-label="Close navigation" onClick={onClose}><FiX /></button></div>
      <div className="ws-restaurant"><span>YOUR RESTAURANT</span><strong>{restaurant}</strong><small>{workspace.label}</small></div>
      <span className="ws-nav-label">YOUR WORKSPACE</span>
      <nav aria-label="Workspace navigation">{workspace.items.map(([path, name, Icon], index) => <NavLink key={path} to={path} end onClick={open ? onClose : undefined} aria-label={name}>
        {createElement(Icon, { 'aria-hidden': true })}<span>{name}</span><small>{String(index + 1).padStart(2, '0')}</small>
      </NavLink>)}</nav>
      <div className="ws-sidebar-bottom"><div className="ws-sidebar-manifesto"><FlowMark /><p>For the love<br />of <em>hospitality.</em></p></div>
        <div className="ws-sidebar-person"><strong>{user?.name || 'Your account'}</strong><span>{user?.email}</span></div>
        <button type="button" aria-label="Log out" className="ws-logout" disabled={loggingOut} onClick={handleLogout}><FiLogOut /><span>{loggingOut ? 'Logging out...' : 'Log out'}</span><FiArrowUpRight /></button>
      </div>
    </aside>
  </>;
}
