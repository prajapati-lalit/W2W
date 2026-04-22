import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Share2, TrendingUp, TrendingDown, Minus, Lightbulb, Upload, CheckCircle, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WASTE_CATEGORIES, PRICING, REUSE_IDEAS, BADGES } from '../data/wasteData';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }),
};

const trendIcons = { up: TrendingUp, down: TrendingDown, stable: Minus };

export default function Results() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const result = state.currentResult;

  useEffect(() => {
    if (!result) navigate('/');
  }, [result, navigate]);

  if (!result) return null;

  const cat = WASTE_CATEGORIES[result.category];
  const pricing = PRICING[result.category];
  const ideas = REUSE_IDEAS[result.category];
  const TrendIcon = trendIcons[pricing.trend];
  const confidence = Math.round(result.confidence * 100);
  const newBadge = state.newBadgeUnlocked ? BADGES.find(b => b.id === state.newBadgeUnlocked) : null;

  const handleShare = () => {
    const text = `♻️ I just classified ${cat.label} waste using Waste2Worth! Estimated value: ₹${pricing.min}–₹${pricing.max}/${pricing.unit}. Try it out!`;
    if (navigator.share) {
      navigator.share({ title: 'Waste2Worth Result', text });
    } else {
      navigator.clipboard.writeText(text);
      alert('Result copied to clipboard!');
    }
  };

  return (
    <div className="page results-page">
      <div className="container">
        {/* Badge Unlock Toast */}
        <AnimatePresence>
          {newBadge && (
            <motion.div
              className="badge-toast"
              initial={{ opacity: 0, y: -60, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <span className="badge-toast-emoji">{newBadge.emoji}</span>
              <div>
                <strong>Badge Unlocked!</strong>
                <p>{newBadge.name}</p>
              </div>
              <button onClick={() => dispatch({ type: 'CLEAR_NEW_BADGE' })}>✕</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.div className="results-header" initial="hidden" animate="visible">
          <motion.button
            className="btn btn-secondary"
            onClick={() => { dispatch({ type: 'CLEAR_RESULT' }); navigate('/'); }}
            variants={fadeUp} custom={0}
          >
            <ArrowLeft size={16} /> New Upload
          </motion.button>
          <motion.div className="results-score-bump" variants={fadeUp} custom={1}>
            <CheckCircle size={16} />
            +{state.uploadHistory[0]?.scoreGain || 10} Green Score
          </motion.div>
        </motion.div>

        {/* Dashboard Grid */}
        <motion.div className="results-grid" initial="hidden" animate="visible">
          {/* Classification Card */}
          <motion.div className="result-card glass-card classification-card" variants={fadeUp} custom={2}>
            <div className="result-card-header">
              <span className="result-card-label">🤖 AI Classification</span>
              <span className="tag tag-green">
                {cat.recyclable ? '♻️ Recyclable' : '🌱 Compostable'}
              </span>
            </div>
            <div className="classification-body">
              {result.imageUrl && (
                <div className="classification-image-wrap">
                  <img src={result.imageUrl} alt="Uploaded waste" />
                </div>
              )}
              <div className="classification-info">
                <div className="classification-category" style={{ color: cat.color }}>
                  <span className="category-emoji">{cat.emoji}</span>
                  <span className="category-name">{cat.label}</span>
                </div>
                {cat.hazardous && (
                  <span className="tag tag-red">⚠️ Hazardous</span>
                )}
                <div className="confidence-section">
                  <div className="confidence-header">
                    <span>Confidence</span>
                    <span className="confidence-value">{confidence}%</span>
                  </div>
                  <div className="confidence-bar">
                    <motion.div
                      className="confidence-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${confidence}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                      style={{ background: cat.gradient }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Value Estimation Card */}
          <motion.div className="result-card glass-card value-card" variants={fadeUp} custom={3}>
            <div className="result-card-header">
              <span className="result-card-label">💰 Value Estimation</span>
              <span className={`trend-badge trend-${pricing.trend}`}>
                <TrendIcon size={14} />
                {pricing.trend}
              </span>
            </div>
            <div className="value-body">
              <div className="value-price">
                <span className="value-currency">₹</span>
                <span className="value-range">{pricing.min} – {pricing.max}</span>
                <span className="value-unit">/ {pricing.unit}</span>
              </div>
              <p className="value-note">Based on current market rates in India</p>
              <div className="value-tags">
                <span className="tag tag-green">Market Active</span>
                <span className="tag tag-blue">Verified Rate</span>
              </div>
            </div>
          </motion.div>

          {/* Reuse Ideas Card */}
          <motion.div className="result-card glass-card ideas-card" variants={fadeUp} custom={4}>
            <div className="result-card-header">
              <span className="result-card-label">💡 Reuse Ideas</span>
              <Lightbulb size={18} style={{ color: 'var(--color-accent-400)' }} />
            </div>
            <div className="ideas-list">
              {ideas.map((idea, i) => (
                <div key={i} className="idea-item">
                  <span className="idea-icon">{idea.icon}</span>
                  <div className="idea-content">
                    <h4>{idea.title}</h4>
                    <p>{idea.description}</p>
                    <span className={`idea-difficulty ${idea.difficulty.toLowerCase()}`}>
                      {idea.difficulty === 'Easy' ? '🟢' : '🟡'} {idea.difficulty}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions Card */}
          <motion.div className="result-card glass-card actions-card" variants={fadeUp} custom={5}>
            <div className="result-card-header">
              <span className="result-card-label">⚡ Quick Actions</span>
            </div>
            <div className="actions-list">
              <Link to="/recyclers" className="action-btn">
                <MapPin size={18} />
                <div>
                  <strong>Find Recyclers</strong>
                  <span>Nearby centers accepting {cat.label.toLowerCase()}</span>
                </div>
              </Link>
              <button className="action-btn" onClick={() => { dispatch({ type: 'CLEAR_RESULT' }); navigate('/'); }}>
                <Upload size={18} />
                <div>
                  <strong>Upload Another</strong>
                  <span>Classify more waste items</span>
                </div>
              </button>
              <button className="action-btn" onClick={handleShare}>
                <Share2 size={18} />
                <div>
                  <strong>Share Results</strong>
                  <span>Inspire others to recycle</span>
                </div>
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .results-page { padding-bottom: var(--space-16); }

        /* Badge Toast */
        .badge-toast {
          position: fixed;
          top: calc(var(--navbar-height) + var(--space-4));
          left: 50%;
          transform: translateX(-50%);
          z-index: 200;
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-5);
          background: rgba(16, 185, 129, 0.15);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-glow-lg);
        }
        .badge-toast-emoji { font-size: 1.5rem; }
        .badge-toast strong { color: var(--color-primary-400); font-size: 0.8125rem; display: block; }
        .badge-toast p { color: var(--text-primary); font-size: 0.875rem; font-weight: 600; margin: 0; }
        .badge-toast button {
          color: var(--text-muted);
          padding: var(--space-1);
          border-radius: var(--radius-sm);
          transition: color var(--transition-fast);
        }
        .badge-toast button:hover { color: var(--text-primary); }

        /* Header */
        .results-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-8);
          flex-wrap: wrap;
          gap: var(--space-3);
        }
        .results-score-bump {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: var(--radius-full);
          color: var(--color-primary-400);
          font-size: 0.8125rem;
          font-weight: 700;
        }

        /* Grid */
        .results-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-6);
        }
        .result-card { padding: var(--space-6); }
        .result-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-5);
        }
        .result-card-label {
          font-size: 0.8125rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
        }

        /* Classification */
        .classification-body {
          display: flex;
          gap: var(--space-5);
          align-items: flex-start;
        }
        .classification-image-wrap {
          width: 120px;
          height: 120px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          flex-shrink: 0;
          border: 2px solid rgba(255,255,255,0.06);
        }
        .classification-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .classification-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .classification-category {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }
        .category-emoji { font-size: 2rem; }
        .category-name {
          font-size: 1.75rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .confidence-section { width: 100%; }
        .confidence-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: var(--space-2);
        }
        .confidence-value {
          font-weight: 700;
          color: var(--color-primary-400);
        }
        .confidence-bar {
          width: 100%;
          height: 8px;
          background: rgba(255,255,255,0.06);
          border-radius: var(--radius-full);
          overflow: hidden;
        }
        .confidence-fill {
          height: 100%;
          border-radius: var(--radius-full);
        }

        /* Value */
        .value-body {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: var(--space-3);
        }
        .value-price {
          display: flex;
          align-items: baseline;
          gap: var(--space-1);
        }
        .value-currency {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary-400);
        }
        .value-range {
          font-size: 2.5rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .value-unit {
          font-size: 1rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .value-note {
          font-size: 0.8125rem;
          color: var(--text-muted);
        }
        .value-tags {
          display: flex;
          gap: var(--space-2);
          flex-wrap: wrap;
        }
        .trend-badge {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          padding: var(--space-1) var(--space-2);
          border-radius: var(--radius-full);
          font-size: 0.6875rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .trend-up { background: rgba(34,197,94,0.15); color: var(--color-success); }
        .trend-down { background: rgba(239,68,68,0.15); color: var(--color-danger); }
        .trend-stable { background: rgba(100,116,139,0.15); color: var(--color-neutral-400); }

        /* Ideas */
        .ideas-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }
        .idea-item {
          display: flex;
          gap: var(--space-4);
          padding: var(--space-4);
          background: var(--surface-glass);
          border-radius: var(--radius-lg);
          border: 1px solid var(--surface-glass-border);
          transition: all var(--transition-fast);
        }
        .idea-item:hover {
          background: var(--surface-glass-hover);
          border-color: rgba(255,255,255,0.12);
        }
        .idea-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .idea-content h4 {
          font-size: 0.9375rem;
          font-weight: 700;
          margin-bottom: var(--space-1);
          color: var(--text-primary);
        }
        .idea-content p {
          font-size: 0.8125rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: var(--space-2);
        }
        .idea-difficulty {
          font-size: 0.6875rem;
          font-weight: 600;
        }
        .idea-difficulty.easy { color: var(--color-success); }
        .idea-difficulty.medium { color: var(--color-warning); }

        /* Actions */
        .actions-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .action-btn {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-4) var(--space-5);
          background: var(--surface-glass);
          border: 1px solid var(--surface-glass-border);
          border-radius: var(--radius-lg);
          color: var(--text-primary);
          text-decoration: none;
          text-align: left;
          transition: all var(--transition-fast);
          width: 100%;
        }
        .action-btn:hover {
          background: rgba(16, 185, 129, 0.08);
          border-color: rgba(16, 185, 129, 0.2);
          color: var(--text-primary);
        }
        .action-btn svg {
          color: var(--color-primary-400);
          flex-shrink: 0;
        }
        .action-btn strong {
          display: block;
          font-size: 0.9375rem;
          margin-bottom: 2px;
        }
        .action-btn span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .results-grid { grid-template-columns: 1fr; }
          .classification-body { flex-direction: column; align-items: center; text-align: center; }
          .classification-image-wrap { width: 100px; height: 100px; }
          .classification-info { align-items: center; }
          .value-range { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
}
