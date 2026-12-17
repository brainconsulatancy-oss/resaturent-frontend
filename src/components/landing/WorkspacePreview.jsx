import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, FlowMark } from './Brand';

const workspaces = [
  { id: 'floor', index: '01', name: 'A floor that flows.', role: 'Floor team', headline: 'Every table. A clear next step.',
    description: 'Keep orders, tables, reservations, and bills together. Spend less time checking a screen and more time looking after your guests.',
    label: 'Floor overview', columns: ['TABLE', 'ORDER', 'STATUS'], rows: [['04', 'Mushroom pappardelle', 'Preparing'], ['07', 'Margherita pizza', 'Ready to serve'], ['12', 'Paneer curry', 'Order received']],
    footer: 'A little clarity goes a long way.', active: 'Tables & orders' },
  { id: 'kitchen', index: '02', name: 'A kitchen in rhythm.', role: 'Kitchen crew', headline: 'Less calling out. More cooking.',
    description: 'Give the pass a clear view of what’s coming, what’s cooking, and what’s ready. A dedicated workspace keeps your kitchen focused.',
    label: 'On the pass', columns: ['TICKET', 'DISH', 'STATUS'], rows: [['104', 'Mushroom pappardelle', 'Preparing'], ['107', 'Margherita pizza', 'Ready'], ['112', 'Paneer curry', 'Confirmed']],
    footer: 'From the first ticket to the final plate.', active: 'Live kitchen' },
  { id: 'business', index: '03', name: 'The bigger picture.', role: 'Owners & managers', headline: 'Know your restaurant by heart.',
    description: 'Bring your people, inventory, and reports into one workspace. See the details behind the day and give your next service a stronger start.',
    label: 'Behind the service', columns: ['AREA', 'DETAIL', 'WORKSPACE'], rows: [['01', 'Your people & their roles', 'Team'], ['02', 'Ingredients & stock levels', 'Inventory'], ['03', 'Orders & payment records', 'Reports']],
    footer: 'Your restaurant, with room to grow.', active: 'Business overview' },
  { id: 'guests', index: '04', name: 'Guests feel at home.', role: 'Guests & regulars', headline: 'Good hospitality starts here.',
    description: 'Let guests discover the menu, place an order, follow its progress, and share their feedback. Make the experience feel as good as the food.',
    label: 'A seat at the table', columns: ['STEP', 'EXPERIENCE', 'FOR YOUR GUESTS'], rows: [['01', 'Find something delicious', 'Menu'], ['02', 'Make it a meal', 'Ordering'], ['03', 'Tell us how it was', 'Feedback']],
    footer: 'Every guest deserves a great experience.', active: 'Guest experience' },
];

export default function WorkspacePreview() {
  const [active, setActive] = useState(0);
  const workspace = workspaces[active];
  function switchWithKeys(event, index) {
    const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? workspaces.length - 1
      : (index + (event.key === 'ArrowDown' ? 1 : -1) + workspaces.length) % workspaces.length;
    setActive(next);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next].focus();
  }
  return <div className="df-workspace-grid">
    <div className="df-workspace-tabs" role="tablist" aria-label="Explore the workspaces" aria-orientation="vertical">
      {workspaces.map((item, index) => <button key={item.id} id={`df-tab-${item.id}`} type="button" role="tab"
        aria-selected={active === index} aria-controls="df-workspace-panel" tabIndex={active === index ? 0 : -1}
        onClick={() => setActive(index)} onKeyDown={event => switchWithKeys(event, index)} className={active === index ? 'is-active' : ''}>
        <span className="df-micro df-tab-index">{item.index}</span>
        <span className="df-tab-copy"><span className="df-tab-name">{item.name}</span><span className="df-tab-description">{item.description}</span></span>
        <Arrow diagonal={false} />
      </button>)}
    </div>
    <div className="df-preview-wrap" data-reveal>
      <div id="df-workspace-panel" role="tabpanel" aria-labelledby={`df-tab-${workspace.id}`} tabIndex="0" className="df-preview">
        <div className="df-preview-topbar"><span><FlowMark /> DineFlow</span><span className="df-preview-dot">{workspace.role}</span></div>
        <div className="df-preview-body" key={workspace.id}>
          <div className="df-preview-meta df-micro"><span>THE ITALIAN TABLE</span><span>DINNER SERVICE</span></div>
          <div className="df-preview-heading"><span className="df-micro">{workspace.active}</span><h3>{workspace.label}<span>↗</span></h3></div>
          <div className="df-preview-summary"><span className="df-service-dot" />{workspace.headline}</div>
          <table className="df-preview-table"><caption className="df-sr-only">{workspace.label} — illustrative sample data</caption>
            <thead><tr>{workspace.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody>{workspace.rows.map((row, index) => <tr key={row[0]}><td><span className="df-table-number">{row[0]}</span></td><td>{row[1]}</td><td><span className={`df-preview-status df-preview-status-${index}`}>{row[2]}</span></td></tr>)}</tbody>
          </table>
          <div className="df-preview-note"><FlowMark /><span>{workspace.footer}</span></div>
        </div>
        <div className="df-preview-bottom df-micro"><span>ONE CONNECTED WORKSPACE</span><span>●</span></div>
      </div>
      <div className="df-preview-caption"><span className="df-micro">AN INTERACTIVE LOOK INSIDE · SAMPLE DATA</span><Link to="/login" className="df-text-link">Open your workspace <Arrow /></Link></div>
    </div>
  </div>;
}
