export default function PageHeader({ title, description, children, index = '01' }) {
  return <header className="ws-page-heading"><div><span className="ws-eyebrow">{index} / YOUR EVERYDAY, CONNECTED</span><h1 className="ws-page-title">{title}</h1>{description && <p>{description}</p>}</div>{children && <div className="ws-page-actions">{children}</div>}</header>;
}
