import { motion } from 'framer-motion';

export default function BadgeCard({ badge, unlocked }) {
  return (
    <motion.div
      className={`badge-card ${unlocked ? 'badge-unlocked' : 'badge-locked'}`}
      whileHover={unlocked ? { scale: 1.05, y: -4 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <div className="badge-emoji">{badge.emoji}</div>
      <h4 className="badge-name">{badge.name}</h4>
      <p className="badge-desc">{badge.description}</p>
      {!unlocked && <p className="badge-req">{badge.requirement}</p>}
      {unlocked && <span className="badge-check">✓ Earned</span>}

      <style>{`
        .badge-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: var(--space-6) var(--space-4);
          border-radius: var(--radius-xl);
          position: relative;
          overflow: hidden;
        }
        .badge-unlocked {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          box-shadow: 0 0 30px rgba(16, 185, 129, 0.08);
        }
        .badge-locked {
          background: var(--surface-glass);
          border: 1px solid var(--surface-glass-border);
          opacity: 0.5;
          filter: grayscale(0.8);
        }
        .badge-emoji {
          font-size: 2.5rem;
          margin-bottom: var(--space-3);
        }
        .badge-name {
          font-size: 0.9375rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-1);
        }
        .badge-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.4;
        }
        .badge-req {
          margin-top: var(--space-2);
          font-size: 0.6875rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .badge-check {
          margin-top: var(--space-2);
          font-size: 0.75rem;
          color: var(--color-primary-400);
          font-weight: 700;
        }
        .badge-unlocked::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg, transparent, rgba(16,185,129,0.05), transparent);
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </motion.div>
  );
}
