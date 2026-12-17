import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowUpRight, FiChevronRight, FiMenu, FiShoppingBag } from 'react-icons/fi';
import { Toaster } from 'sonner';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { API_BASE } from '../../lib/api';
import { workspaces } from './navigation';
import WorkspaceSidebar from './WorkspaceSidebar';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/dm-sans/wght.css';
import './workspace.css';

export default function WorkspaceLayout({ role = 'customer' }) {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [restaurant, setRestaurant] = useState('Your restaurant');
  const toggle = useRef(null);
  const { user } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const workspace = workspaces[role];
  const page = workspace.items.find(([path]) => path === location.pathname)?.[1] || 'Checkout';
  const initials = (user?.name || 'DF').split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase();
  const quantity = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const date = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date());

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/restaurants`, { signal: controller.signal }).then(response => response.ok ? response.json() : null)
      .then(payload => { if (!controller.signal.aborted) setRestaurant(payload?.data?.find(item => item.id === user?.restaurant_id)?.name || 'Your restaurant'); })
      .catch(() => {});
    return () => controller.abort();
  }, [user?.restaurant_id]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1100px)');
    const resize = event => { if (event.matches) setNavigationOpen(false); };
    desktop.addEventListener('change', resize);
    return () => desktop.removeEventListener('change', resize);
  }, []);

  function closeNavigation() {
    setNavigationOpen(false);
    requestAnimationFrame(() => toggle.current?.focus());
  }

  return <div className={`ws-shell ws-shell-${role}`} data-workspace={role}>
    <a className="ws-skip" href="#workspace-content">Skip to workspace</a>
    <WorkspaceSidebar role={role} restaurant={restaurant} open={navigationOpen} onClose={closeNavigation} />
    <div className="ws-main" inert={navigationOpen ? true : undefined}>
      <header className="ws-topbar">
        <div className="ws-topbar-context"><button ref={toggle} type="button" className="ws-menu-toggle" aria-label="Open navigation" aria-expanded={navigationOpen} aria-controls="workspace-navigation" onClick={() => setNavigationOpen(true)}><FiMenu /></button>
          <span className="ws-topbar-role">{workspace.label}</span><FiChevronRight className="ws-breadcrumb-arrow" /><span className="ws-breadcrumb-page">{page}</span>
        </div>
        <div className="ws-topbar-actions"><span className="ws-date">{date}</span><Link className="ws-website-link" to="/welcome">View website <FiArrowUpRight /></Link>
          {role === 'customer' && <Link to="/menu" className="ws-cart-link" aria-label={`Your menu and cart, ${quantity} items`}><FiShoppingBag /><span>{quantity}</span></Link>}
          <button className="ws-account" type="button" onClick={role === 'customer' ? () => navigate('/user-profile') : undefined} disabled={role !== 'customer'} aria-label={role === 'customer' ? 'Open your profile' : `${user?.name}, ${workspace.label}`}>
            <span className="ws-avatar">{initials}</span><span className="ws-account-copy"><strong>{user?.name || 'Your account'}</strong><span>{role === 'customer' ? 'Your account' : workspace.label}</span></span>
          </button>
        </div>
      </header>
      <main id="workspace-content" className="ws-content" tabIndex="-1">
        <div className="ws-context-line"><span>{workspace.kicker}</span><span>{role === 'customer' ? 'A GOOD MEAL AWAITS' : 'SAMPLE SERVICE DATA'}</span></div>
        <div className="ws-page-transition" key={location.pathname}><Outlet /></div>
      </main>
      <footer className="ws-footer"><span>GOOD FOOD. GREAT FLOW.</span><span>Thoughtfully made for hospitality.</span><Link to="/welcome">DineFlow <FiArrowUpRight /></Link></footer>
    </div>
    <Toaster position="bottom-right" richColors />
  </div>;
}
