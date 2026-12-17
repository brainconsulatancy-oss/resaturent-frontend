// One-time presentation migration. Event handlers, data, and calculations are retained.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { parse } from '@babel/parser';
import traverseModule from '@babel/traverse';
import generateModule from '@babel/generator';
import * as t from '@babel/types';

const traverse = traverseModule.default;
const generate = generateModule.default;
const palette = { '#ff6b35': '#B83D27', '#ff004f': '#B83D27', '#e83251': '#36503D', '#e55a2b': '#36503D',
  '#3b82f6': '#66816B', '#f59e0b': '#B6915C', '#22c55e': '#879B71', '#ef4444': '#B85B47',
  '#6366f1': '#77856E', '#8b5cf6': '#A4927D', '#10b981': '#6D8963', '#06b6d4': '#799C8B' };
const titles = { AdminDashboard: 'Your restaurant, in rhythm.', Inventory: 'The stockroom.', Users: 'Guests & users.', Staffs: 'Your people.',
  DailySales: 'Your daily sales.', Analytics: 'The bigger picture.', RevenueReports: 'Your revenue, at a glance.',
  OrdersPage: 'Every order, in view.', ReservationsPage: 'A seat for everyone.', BillingPage: 'Billing.', MenuPage: 'Your menu.',
  InventoryPage: 'Ingredients, in order.', ReportsPage: 'Your service, in numbers.', KitchenDashboard: 'Good things on the pass.',
  LiveOrders: 'The live order board.', Menu: 'Something good is on the menu.', Feedback: 'Your experience matters.',
  OrderHistory: 'Your orders.', Payment: 'The finishing touch.', Checkout: 'Make it a meal.' };
const folders = ['Admin', 'Staff', 'Kitchen', 'User'];
const skip = new Set(['AdminLayout.jsx', 'DashboardLayout.jsx', 'KitchenLayout.jsx', 'Home.jsx', 'Dashboard.jsx', 'MyOrder.jsx', 'UserProfile.jsx']);
const attr = (node, key) => node.openingElement.attributes.find(a => t.isJSXAttribute(a) && a.name.name === key);
const tag = node => t.isJSXIdentifier(node.openingElement?.name) ? node.openingElement.name.name : '';
function classes(node) {
  const value = attr(node, 'className')?.value;
  return t.isStringLiteral(value) ? value.value : t.isJSXExpressionContainer(value) && t.isTemplateLiteral(value.expression) ? value.expression.quasis.map(q => q.value.cooked).join(' ') : '';
}
function addClass(node, value) {
  if (classes(node).split(/\s+/).includes(value)) return;
  const existing = attr(node, 'className');
  if (!existing) node.openingElement.attributes.push(t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral(value)));
  else if (t.isStringLiteral(existing.value)) existing.value.value += ` ${value}`;
  else if (t.isJSXExpressionContainer(existing.value) && t.isTemplateLiteral(existing.value.expression)) {
    const last = existing.value.expression.quasis.at(-1); last.value.raw += ` ${value}`; last.value.cooked += ` ${value}`;
  } else if (t.isJSXExpressionContainer(existing.value)) existing.value.expression = t.binaryExpression('+', existing.value.expression, t.stringLiteral(` ${value}`));
}
function has(node, predicate) {
  if (!node || typeof node !== 'object') return false;
  if (predicate(node)) return true;
  return (t.VISITOR_KEYS[node.type] || []).some(key => Array.isArray(node[key]) ? node[key].some(n => has(n, predicate)) : has(node[key], predicate));
}
function theme(value) {
  return value.replace(/#[\da-fA-F]{6}\b/g, hex => palette[hex.toLowerCase()] || hex)
    .replaceAll('bg-orange-500', 'bg-[var(--button)]').replaceAll('hover:bg-orange-600', 'hover:bg-[#36503D]')
    .replaceAll('text-orange-500', 'text-[var(--primary)]').replaceAll('focus:ring-orange-500', 'focus:ring-[#75846A]')
    .replaceAll('hover:-translate-y-1', '').replaceAll('hover:scale-105', '').replaceAll('animate-pulse', '')
    .replaceAll("font-['Shadows_Into_Light',_cursive]", 'font-serif');
}
for (const folder of folders) for (const filename of readdirSync(`src/Routes/${folder}`).filter(name => name.endsWith('.jsx') && !skip.has(name))) {
  const path = `src/Routes/${folder}/${filename}`, ast = parse(readFileSync(path, 'utf8'), { sourceType: 'module', plugins: ['jsx'] });
  const name = filename.replace('.jsx', '');
  const setters = new Map();
  let heading;
  let fallbackHeading;
  let dialogs = 0;
  traverse(ast, {
    VariableDeclarator(p) {
      if (t.isArrayPattern(p.node.id) && t.isCallExpression(p.node.init) && p.node.init.callee.name === 'useState') {
        const [state, setter] = p.node.id.elements;
        if (t.isIdentifier(state) && t.isIdentifier(setter)) setters.set(state.name, setter.name);
      }
    },
    StringLiteral(p) { p.node.value = theme(p.node.value); },
    TemplateElement(p) { p.node.value.raw = theme(p.node.value.raw); if (p.node.value.cooked != null) p.node.value.cooked = theme(p.node.value.cooked); },
    JSXElement(p) {
      const node = p.node, type = tag(node), cls = classes(node);
      if (type === 'h1' && !heading) heading = p;
      if (type === 'h2' && !fallbackHeading && cls.includes('text-3xl')) fallbackHeading = p;
      if (['div', 'section', 'article', 'Card'].includes(type) && /rounded/.test(cls) && /(bg-white|bg-card|shadow-soft)/.test(cls)) addClass(node, 'ws-panel');
      if (type === 'table') {
        if (p.parentPath.isJSXElement()) addClass(p.parentPath.node, 'ws-table-wrap');
      }
      if (type === 'span' && attr(node, 'htmlFor')) { node.openingElement.name.name = 'label'; node.closingElement.name.name = 'label'; }
      if (['input', 'select', 'textarea', 'Input'].includes(type) && !attr(node, 'aria-label') && !attr(node, 'aria-labelledby')) {
        const placeholder = attr(node, 'placeholder'), fieldName = attr(node, 'name');
        if (placeholder?.value) node.openingElement.attributes.push(t.jsxAttribute(t.jsxIdentifier('aria-label'), t.cloneNode(placeholder.value, true)));
        else if (fieldName?.value && t.isStringLiteral(fieldName.value)) node.openingElement.attributes.push(t.jsxAttribute(t.jsxIdentifier('aria-label'), t.stringLiteral(fieldName.value.value)));
        else if (type === 'select') node.openingElement.attributes.push(t.jsxAttribute(t.jsxIdentifier('aria-label'), t.stringLiteral('Filter selection')));
      }
      if (['button', 'Button'].includes(type) && !attr(node, 'aria-label')) {
        const visible = node.children.filter(child => !(t.isJSXText(child) && !child.value.trim()));
        const icons = visible.filter(child => t.isJSXElement(child) && /^Fa/.test(tag(child)));
        if (icons.length && icons.length === visible.length) {
          const label = { FaEdit: 'Edit item', FaTrash: 'Delete item', FaPlus: 'Add item', FaMinus: 'Reduce quantity', FaTimes: 'Close editor', FaPrint: 'Print', FaEye: 'View details' }[tag(icons[0])] || 'Open action';
          node.openingElement.attributes.push(t.jsxAttribute(t.jsxIdentifier('aria-label'), t.stringLiteral(label))); addClass(node, 'ws-icon-button');
        }
      }
      if (cls.includes('grid')) {
        const children = node.children.filter(child => t.isJSXElement(child));
        const mappedStats = node.children.some(child => t.isJSXExpressionContainer(child) && t.isCallExpression(child.expression) && t.isMemberExpression(child.expression.callee) && /stat/i.test(child.expression.callee.object.name || ''));
        const staticStats = children.length >= 3 && children.length <= 4 && children.every(child => has(child, n => t.isJSXElement(n) && /text-3xl/.test(classes(n))) && !has(child, n => t.isJSXElement(n) && ['input', 'form'].includes(tag(n))));
        if (mappedStats || staticStats) addClass(node, 'ws-stats');
      }
      if (name === 'OrdersPage' && type === 'Card') addClass(node, 'ws-order-card');
      if (name === 'LiveOrders' && attr(node, 'key') && /flex-col gap-4/.test(cls)) addClass(node, 'ws-kitchen-card');
      if (name === 'OrderHistory' && /grid-cols-2/.test(cls) && p.parentPath.isJSXElement() && has(node, n => t.isIdentifier(n) && n.name === 'orders')) addClass(node, 'ws-order-grid');
      if (/fixed/.test(cls) && /inset-0/.test(cls) && has(node, n => t.isJSXElement(n) && tag(n) === 'form')) {
        const parent = p.parentPath;
        const state = parent.isLogicalExpression() && t.isIdentifier(parent.node.left) ? parent.node.left.name : null;
        if (state && setters.has(state)) {
          node.openingElement.name = t.jsxIdentifier('WorkspaceDialog'); node.closingElement.name = t.jsxIdentifier('WorkspaceDialog');
          node.openingElement.attributes = [t.jsxAttribute(t.jsxIdentifier('label'), t.stringLiteral(`${name} editor`)),
            t.jsxAttribute(t.jsxIdentifier('onClose'), t.jsxExpressionContainer(t.arrowFunctionExpression([], t.callExpression(t.identifier(setters.get(state)), [t.booleanLiteral(false)]))))];
          dialogs++;
        }
      }
    },
  });
  heading ||= fallbackHeading;
  if (heading) {
    const node = heading.node;
    node.openingElement.name = t.jsxIdentifier('h1'); node.closingElement.name = t.jsxIdentifier('h1');
    addClass(node, 'ws-page-title');
    if (titles[name]) node.children = [t.jsxText(titles[name])];
    let parent = heading.parentPath;
    while (parent?.isJSXElement()) {
      const cls = classes(parent.node);
      if (/bg-\[var\(--button\)\]/.test(cls) && /text-white/.test(cls)) { addClass(parent.node, 'ws-page-heading'); break; }
      if (parent.parentPath?.isReturnStatement() || parent.parentPath?.isArrowFunctionExpression()) break;
      parent = parent.parentPath;
    }
  }
  if (dialogs) ast.program.body.unshift(t.importDeclaration([t.importDefaultSpecifier(t.identifier('WorkspaceDialog'))], t.stringLiteral('../../components/workspace/WorkspaceDialog')));
  writeFileSync(path, generate(ast, { comments: true, jsescOption: { minimal: true } }).code + '\n');
  console.log(`${folder}/${filename}: presentation updated${dialogs ? `, ${dialogs} accessible dialog` : ''}`);
}
