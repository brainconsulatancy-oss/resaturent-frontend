import { Link } from 'react-router-dom';
import { Brand } from '../landing/Brand';
import './auth.css';

export default function AuthLayout({
  eyebrow,
  title,
  subtitle,
  asideEyebrow = 'GOOD FOOD. GREAT FLOW.',
  asideHeading,
  asideBody,
  image,
  imageAlt = 'Hospitality dining room',
  children,
}) {
  return (
    <div className="df-auth">
      <aside className="df-auth-aside">
        <Link to="/welcome" className="df-auth-brand" aria-label="DineFlow home">
          <Brand />
        </Link>

        {image && (
          <div className="df-auth-arch">
            <img src={image} alt={imageAlt} loading="eager" />
          </div>
        )}

        <div className="df-auth-aside-copy">
          <span className="df-auth-eyebrow">{asideEyebrow}</span>
          <h2>{asideHeading}</h2>
          <p>{asideBody}</p>
        </div>
      </aside>

      <div className="df-auth-main">
        <div className="df-auth-card fade-in">
          <Link to="/welcome" className="df-auth-back">
            ← Back to DineFlow
          </Link>
          {eyebrow && <span className="df-auth-card-eyebrow">{eyebrow}</span>}
          <h1 className="df-auth-title">{title}</h1>
          {subtitle && <p className="df-auth-subtitle">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
