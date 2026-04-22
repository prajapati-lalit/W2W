import { motion } from 'framer-motion';
import { Trash2, Leaf, Award, Clock, BarChart3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BADGES, LEVELS, WASTE_CATEGORIES } from '../data/wasteData';
import ScoreRing from '../components/ScoreRing';
import BadgeCard from '../components/BadgeCard';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }),
};

function getLevel(score) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (score >= LEVELS[i].minScore) return { ...LEVELS[i], index: i };
  }
  return { ...LEVELS[0], index: 0 };
}

export default function Profile() {
  const { state, dispatch } = useApp();
  const level = getLevel(state.greenScore);
  const nextLevel = LEVELS[level.index + 1];
  const progressInLevel = nextLevel
    ? ((state.greenScore - level.minScore) / (nextLevel.minScore - level.minScore)) * 100
    : 100;

  const totalWeight = state.uploadHistory.length * 2.5; // mock ~2.5kg per item

  return (
    <div className="page profile-page">
      <div className="container">
        <motion.div initial="hidden" animate="visible">
          {/* Score Section */}
          <motion.div className="profile-hero glass-card" variants={fadeUp} custom={0}>
            <div className="profile-hero-content">
              <ScoreRing score={state.greenScore} />
              <div className="profile-hero-info">
                <span className="tag tag-green">Level {level.index + 1}</span>
                <h2 className="profile-level-name">{level.name}</h2>
                {nextLevel && (
                  <div className="level-progress">
                    <div className="level-progress-header">
                      <span>{state.greenScore} / {nextLevel.minScore} XP</span>
                      <span>{Math.round(progressInLevel)}%</span>
                    </div>
                    <div className="level-progress-bar">
                      <motion.div
                        className="level-progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressInLevel}%` }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
                      />
                    </div>
                    <p className="level-next">
                      {nextLevel.minScore - state.greenScore} more points to <strong>{nextLevel.name}</strong>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Impact Stats */}
            <div className="impact-grid">
              <div className="impact-item">
                <BarChart3 size={20} />
                <span className="impact-value">{state.uploadHistory.length}</span>
                <span className="impact-label">Items Classified</span>
              </div>
              <div className="impact-item">
                <Leaf size={20} />
                <span className="impact-value">{totalWeight.toFixed(1)} kg</span>
                <span className="impact-label">Waste Diverted</span>
              </div>
              <div className="impact-item">
                <Award size={20} />
                <span className="impact-value">{state.unlockedBadges.length}/{BADGES.length}</span>
                <span className="impact-label">Badges Earned</span>
              </div>
            </div>
          </motion.div>

          {/* Badges */}
          <motion.div variants={fadeUp} custom={1}>
            <h2 className="section-title" style={{ marginBottom: 'var(--space-6)', marginTop: 'var(--space-10)' }}>
              🏅 Badges
            </h2>
            <div className="badge-grid">
              {BADGES.map((badge) => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  unlocked={state.unlockedBadges.includes(badge.id)}
                />
              ))}
            </div>
          </motion.div>

          {/* Upload History */}
          <motion.div variants={fadeUp} custom={2}>
            <div className="history-header" style={{ marginTop: 'var(--space-10)' }}>
              <h2 className="section-title">📋 Upload History</h2>
              {state.uploadHistory.length > 0 && (
                <button
                  className="btn btn-secondary"
                  style={{ fontSize: '0.8125rem' }}
                  onClick={() => {
                    if (confirm('Reset all data? This cannot be undone.')) {
                      dispatch({ type: 'RESET' });
                    }
                  }}
                >
                  <Trash2 size={14} /> Reset
                </button>
              )}
            </div>

            {state.uploadHistory.length === 0 ? (
              <div className="empty-history glass-card">
                <Clock size={40} style={{ color: 'var(--text-muted)', opacity: 0.5 }} />
                <p>No uploads yet</p>
                <span>Upload your first waste image to start tracking!</span>
              </div>
            ) : (
              <div className="history-list">
                {state.uploadHistory.map((item, i) => {
                  const cat = WASTE_CATEGORIES[item.category];
                  const date = new Date(item.date);
                  return (
                    <motion.div
                      key={i}
                      className="history-item glass-card"
                      variants={fadeUp}
                      custom={i + 3}
                      whileHover={{ x: 4 }}
                    >
                      {item.imageUrl && (
                        <div className="history-thumb">
                          <img src={item.imageUrl} alt={cat.label} />
                        </div>
                      )}
                      <div className="history-info">
                        <div className="history-top">
                          <span className="history-category" style={{ color: cat.color }}>
                            {cat.emoji} {cat.label}
                          </span>
                          <span className="history-score">+{item.scoreGain}</span>
                        </div>
                        <span className="history-confidence">
                          {Math.round(item.confidence * 100)}% confidence
                        </span>
                        <span className="history-date">
                          {date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          {' · '}
                          {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .profile-page { padding-bottom: var(--space-16); }

        .profile-hero {
          padding: var(--space-8);
        }
        .profile-hero-content {
          display: flex;
          align-items: center;
          gap: var(--space-8);
          margin-bottom: var(--space-8);
        }
        .profile-hero-info {
          flex: 1;
        }
        .profile-level-name {
          font-size: 1.75rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          margin: var(--space-2) 0 var(--space-4);
          color: var(--text-primary);
        }
        .level-progress { width: 100%; max-width: 360px; }
        .level-progress-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: var(--space-2);
        }
        .level-progress-bar {
          width: 100%;
          height: 10px;
          background: rgba(255,255,255,0.06);
          border-radius: var(--radius-full);
          overflow: hidden;
        }
        .level-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--color-primary-600), var(--color-primary-400));
          border-radius: var(--radius-full);
        }
        .level-next {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-top: var(--space-2);
        }
        .level-next strong { color: var(--color-primary-400); }

        .impact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-4);
          padding-top: var(--space-6);
          border-top: 1px solid var(--surface-glass-border);
        }
        .impact-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-2);
          text-align: center;
        }
        .impact-item svg { color: var(--color-primary-400); }
        .impact-value {
          font-size: 1.375rem;
          font-weight: 800;
          color: var(--text-primary);
        }
        .impact-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        /* Badges */
        .badge-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: var(--space-4);
        }

        /* History */
        .history-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-6);
        }
        .history-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .history-item {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-4) var(--space-5);
        }
        .history-thumb {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-md);
          overflow: hidden;
          flex-shrink: 0;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .history-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .history-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .history-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .history-category {
          font-weight: 700;
          font-size: 0.9375rem;
        }
        .history-score {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-primary-400);
          background: rgba(16,185,129,0.1);
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }
        .history-confidence {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .history-date {
          font-size: 0.6875rem;
          color: var(--text-muted);
          opacity: 0.7;
        }
        .empty-history {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-12);
          text-align: center;
          margin-top: var(--space-4);
        }
        .empty-history p {
          font-size: 1.0625rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .empty-history span {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .profile-hero { padding: var(--space-6); }
          .profile-hero-content {
            flex-direction: column;
            text-align: center;
          }
          .profile-hero-info { align-items: center; display: flex; flex-direction: column; }
          .level-progress { max-width: 100%; }
          .impact-grid { grid-template-columns: repeat(3, 1fr); gap: var(--space-2); }
          .badge-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}
