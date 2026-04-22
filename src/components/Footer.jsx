import { Leaf, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <Leaf size={18} className="footer-icon" />
          <span>Waste<span style={{ color: 'var(--color-primary-400)' }}>2</span>Worth</span>
        </div>
        <p className="footer-text">
          Built with <Heart size={14} style={{ color: 'var(--color-danger)', display: 'inline', verticalAlign: 'middle' }} /> for a greener planet
        </p>
        <p className="footer-copyright">
          © {new Date().getFullYear()} Waste2Worth. Making waste valuable.
        </p>
      </div>

      <style>{`
        .footer {
          margin-top: auto;
          border-top: 1px solid rgba(255,255,255,0.06);
          background: rgba(5, 13, 10, 0.6);
          backdrop-filter: blur(10px);
        }
        .footer-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-8) var(--space-6);
          text-align: center;
        }
        .footer-brand {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-weight: 700;
          font-size: 1.125rem;
          color: var(--text-primary);
        }
        .footer-icon {
          color: var(--color-primary-400);
        }
        .footer-text {
          color: var(--text-muted);
          font-size: 0.875rem;
        }
        .footer-copyright {
          color: var(--text-muted);
          font-size: 0.75rem;
          opacity: 0.6;
        }
      `}</style>
    </footer>
  );
}
