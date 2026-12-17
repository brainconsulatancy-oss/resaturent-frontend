import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, Brand, FlowMark } from '../../components/landing/Brand';
import MagneticLink from '../../components/landing/MagneticLink';
import WorkspacePreview from '../../components/landing/WorkspacePreview';
import useLandingMotion from '../../hooks/useLandingMotion';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/dm-sans/wght.css';
import 'lenis/dist/lenis.css';
import './landing.css';

const serviceSteps = [
  ['01', 'Bring everyone to the table.', 'Set up your restaurant and give every member of your team a workspace of their own.'],
  ['02', 'Find your service rhythm.', 'Connect the floor, the kitchen, and the back office. Keep the next step clear for everyone.'],
  ['03', 'Make room for the good stuff.', 'Less back-and-forth. More attention for your food, your people, and the guests who keep coming back.'],
];
const team = [['Owners & managers', 'See the bigger picture.'], ['Floor teams', 'Stay a step ahead.'], ['Kitchen crews', 'Keep the pass moving.'], ['Guests & regulars', 'Feel looked after.']];

function HospitalitySeal() {
  return <div className="df-seal" aria-hidden="true"><svg viewBox="0 0 120 120" className="df-seal-text">
    <defs><path id="df-seal-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
    <text><textPath href="#df-seal-circle" textLength="275">MADE FOR PEOPLE · BUILT FOR HOSPITALITY · </textPath></text>
  </svg><FlowMark /></div>;
}

function LandingHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  function closeWithEscape(event) {
    if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
  }
  return <header className="df-header" onKeyDown={closeWithEscape}>
    <div className="df-container df-header-inner">
      <a className="df-logo-link" href="#top" aria-label="DineFlow home"><Brand /></a>
      <nav className="df-desktop-nav" aria-label="Main navigation">
        <a href="#platform">The platform</a><a href="#service">How it works</a><a href="#team">Built for you</a>
      </nav>
      <div className="df-header-actions"><Link to="/login" className="df-signin">Sign in <Arrow /></Link><MagneticLink to="/restaurant/register" className="df-nav-cta">Get started</MagneticLink></div>
      <button ref={menuButton} type="button" className={`df-menu-toggle ${open ? 'is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="df-mobile-nav" onClick={() => setOpen(!open)}><span /><span /></button>
    </div>
    {open && <nav id="df-mobile-nav" className="df-mobile-nav" aria-label="Mobile navigation" onClick={() => setOpen(false)}>
      <a href="#platform">The platform <Arrow /></a><a href="#service">How it works <Arrow /></a><a href="#team">Built for you <Arrow /></a>
      <Link to="/login">Sign in <Arrow /></Link><Link to="/restaurant/register">Start your restaurant <Arrow /></Link>
    </nav>}
  </header>;
}

export default function Landing() {
  const root = useRef(null);
  const cursor = useRef(null);
  const [motionPaused, setMotionPaused] = useState(false);
  useLandingMotion(root, cursor, motionPaused);

  return <div className="df-landing" ref={root} id="top" data-motion={motionPaused ? 'paused' : 'running'}>
    <a href="#df-content" className="df-skip">Skip to content</a>
    <LandingHeader />
    <main id="df-content" tabIndex="-1">
      <section className="df-hero df-container" aria-labelledby="df-hero-heading">
        <div className="df-hero-meta df-micro"><span><span className="df-small-cross">✳</span> HOSPITALITY, IN HARMONY.</span><span>A LITTLE LESS ADMIN.<br />A LOT MORE POSSIBILITY.</span></div>
        <div className="df-hero-grid">
          <div className="df-hero-copy">
            <div className="df-eyebrow df-micro"><span className="df-service-dot" /> THE RESTAURANT OPERATING SYSTEM</div>
            <h1 id="df-hero-heading"><span className="df-hero-line"><span>Good food.</span></span><span className="df-hero-line"><span><em>Great flow.</em></span></span></h1>
            <p className="df-hero-description">For everything behind a great restaurant.<br />Bring your people, your kitchen, and your big ideas into one beautiful rhythm.</p>
            <div className="df-hero-actions"><MagneticLink to="/restaurant/register">Start your restaurant</MagneticLink><a href="#platform" className="df-hero-explore"><span className="df-play">↘</span> Take a closer look</a></div>
            <div className="df-hero-footnote"><span className="df-overlap-circles" aria-hidden="true"><span>F</span><span>K</span><span>Y</span></span><span>For the floor. For the kitchen.<br /><strong>For the love of hospitality.</strong></span></div>
          </div>
          <div className="df-hero-visual">
            <a href="#platform" className="df-hero-image" data-cursor="explore" aria-label="Explore the DineFlow platform">
              <img src="/images/dineflow-pasta.webp" alt="Fresh pappardelle with mushrooms, spinach, and a generous finish of parmesan" width="1400" height="1023" fetchPriority="high" decoding="async" />
            </a>
            <HospitalitySeal />
            <div className="df-order-ticket" aria-label="Illustrative order ticket: table seven is ready to serve">
              <div className="df-ticket-top df-micro">A LITTLE MOMENT OF CLARITY <FlowMark /></div>
              <div className="df-ticket-table">Table <em>07.</em></div>
              <p>Good things are<br />ready to be served.</p>
              <div className="df-ticket-status df-micro"><span className="df-service-dot" /> KITCHEN → FLOOR <Arrow /></div>
            </div>
            <div className="df-image-caption df-micro"><span>THE DETAILS MAKE THE DIFFERENCE.</span><span>EST. FOR BETTER DAYS</span></div>
          </div>
        </div>
        <div className="df-hero-baseline df-micro"><span>GOOD SERVICE IS A TEAM SPORT.</span><a href="#platform" aria-label="Scroll to the platform">SCROLL TO FIND YOUR FLOW <span>↓</span></a></div>
      </section>

      <div className="df-marquee" aria-hidden="true"><div className="df-marquee-track">{[0, 1, 2, 3].map(i => <span key={i}>Less friction.<FlowMark /><em>More connection.</em><FlowMark /></span>)}</div></div>

      <section id="platform" className="df-platform df-container df-section" aria-labelledby="df-platform-heading">
        <div className="df-section-label df-micro" data-reveal><span>01 / ONE CONNECTED PLATFORM</span><FlowMark /></div>
        <div className="df-section-heading" data-reveal><h2 id="df-platform-heading">Everyone in sync.<br /><em>Everyone in their element.</em></h2><p>Great hospitality is a hundred little things done well. Give every part of your restaurant a place to do its best work.</p></div>
        <WorkspacePreview />
      </section>

      <section id="service" className="df-service df-container df-section" aria-labelledby="df-service-heading">
        <div className="df-section-label df-micro" data-reveal><span>02 / A BETTER KIND OF BUSY</span><span>FROM SETUP TO SERVICE</span></div>
        <div className="df-section-heading" data-reveal><h2 id="df-service-heading">A little structure.<br /><em>A lot more freedom.</em></h2><p>Keep the moving parts moving together. A simpler everyday rhythm starts with three small steps.</p></div>
        <ol className="df-service-list">{serviceSteps.map(([index, title, description]) => <li key={index} data-reveal><span className="df-step-index">{index}</span><h3>{title}</h3><p>{description}</p><Arrow /></li>)}</ol>
      </section>

      <section id="team" className="df-team" aria-labelledby="df-team-heading">
        <div className="df-container df-team-grid">
          <div className="df-team-visual" data-reveal><div className="df-team-image"><img src="/images/dineflow-dining.webp" alt="A carefully plated dish being served at a candlelit restaurant table" width="1600" height="1067" loading="lazy" decoding="async" data-parallax /></div><div className="df-team-stamp"><FlowMark /><span className="df-micro">THE HUMAN<br />SIDE OF SERVICE.</span></div><p className="df-micro">SOME THINGS WILL ALWAYS BE PERSONAL.</p></div>
          <div className="df-team-copy"><div className="df-section-label df-micro" data-reveal>03 / PEOPLE MAKE THE PLACE</div><h2 id="df-team-heading" data-reveal>Made for the<br /><em>people</em> who<br />make the place.</h2><p className="df-team-description" data-reveal>Behind every memorable meal is a team that cares. DineFlow gives them the space, clarity, and connection to make it happen.</p>
            <div className="df-team-roles">{team.map(([name, description], i) => <Link to="/login" key={name} data-reveal><span className="df-micro">0{i + 1}</span><span><strong>{name}</strong><span>{description}</span></span><Arrow /></Link>)}</div>
          </div>
        </div>
      </section>

      <section className="df-neighborhood df-container" aria-labelledby="df-neighborhood-heading">
        <div className="df-neighborhood-head" data-reveal><div><span className="df-micro">A TASTE OF WHAT’S INSIDE</span><h2 id="df-neighborhood-heading">Different flavours. <em>One shared flow.</em></h2></div><Link to="/register" className="df-text-link">Explore the demo restaurants <Arrow /></Link></div>
        <div className="df-restaurant-marks" aria-label="Restaurants included in the demo" data-reveal><span className="df-mark-italian">The Italian<br /><em>Table.</em></span><span className="df-mark-burger">BURGER<br /><span>HAVEN</span></span><span className="df-mark-spice"><span aria-hidden="true">✳</span> spice<br />garden</span><span className="df-mark-ocean">Ocean View<span>DINER & GOOD TIMES</span></span></div>
        <p className="df-demo-note df-micro">DEMO RESTAURANTS · EXPLORE THE EXPERIENCE WITH A GUEST ACCOUNT</p>
      </section>

      <section className="df-invitation df-container" aria-labelledby="df-invitation-heading">
        <div className="df-invitation-image" data-reveal><img src="/images/dineflow-kitchen.webp" alt="A generous platter of grilled skewers, vegetables, and sauces ready to share" width="1000" height="1500" loading="lazy" decoding="async" /></div>
        <div className="df-invitation-copy" data-reveal><span className="df-micro">04 / YOUR NEXT CHAPTER</span><h2 id="df-invitation-heading">Make room<br />for <em>great service.</em></h2><p>Your people. Your place. Your way of doing things.<br />A little more connected, with DineFlow.</p><MagneticLink to="/restaurant/register">Let’s find your flow</MagneticLink><Link to="/register" className="df-guest-link">Just here for the food? Join as a guest <Arrow /></Link></div>
        <FlowMark className="df-invitation-flower" />
      </section>
    </main>

    <footer className="df-footer df-container"><div className="df-footer-top"><a href="#top" aria-label="DineFlow home"><Brand /></a><p>Good food brings people together.<br />Good flow keeps it that way.</p><nav aria-label="Footer navigation"><a href="#platform">The platform</a><Link to="/login">Sign in</Link><Link to="/restaurant/register">Get started <Arrow /></Link></nav></div><div className="df-footer-wordmark" aria-hidden="true">Dine<em>Flow.</em><FlowMark /></div><div className="df-footer-bottom df-micro"><span>© {new Date().getFullYear()} DINEFLOW</span><span>THOUGHTFULLY MADE FOR HOSPITALITY.</span><button type="button" aria-pressed={motionPaused} onClick={() => setMotionPaused(value => !value)}>{motionPaused ? 'Resume motion' : 'Pause motion'}</button><a href="#top">BACK TO TOP ↑</a></div></footer>
    <div ref={cursor} className="df-custom-cursor" aria-hidden="true"><Arrow /><span>Explore</span></div>
  </div>;
}
