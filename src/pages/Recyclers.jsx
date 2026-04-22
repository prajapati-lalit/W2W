import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Star, Filter } from 'lucide-react';
import { RECYCLERS, WASTE_CATEGORIES } from '../data/wasteData';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }),
};

export default function Recyclers() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? RECYCLERS
    : RECYCLERS.filter(r => r.materials.includes(activeFilter));

  const sortedRecyclers = [...filtered].sort((a, b) => a.distance - b.distance);

  return (
    <div className="page recyclers-page">
      <div className="container">
        <motion.div initial="hidden" animate="visible">
          <motion.h1 className="section-title" variants={fadeUp} custom={0}>
            Nearby Recyclers & Artisans
          </motion.h1>
          <motion.p className="section-subtitle" style={{ marginBottom: 'var(--space-8)' }} variants={fadeUp} custom={1}>
            Find verified recycling centers and artisans near you
          </motion.p>

          {/* Filter Bar */}
          <motion.div className="filter-bar" variants={fadeUp} custom={2}>
            <Filter size={16} style={{ color: 'var(--text-muted)' }} />
            <button
              className={`filter-chip ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All
            </button>
            {Object.entries(WASTE_CATEGORIES).map(([key, cat]) => (
              <button
                key={key}
                className={`filter-chip ${activeFilter === key ? 'active' : ''}`}
                onClick={() => setActiveFilter(key)}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Recycler Grid */}
          <div className="recycler-grid">
            {sortedRecyclers.map((recycler, i) => (
              <motion.div
                key={recycler.id}
                className="recycler-card glass-card"
                variants={fadeUp}
                custom={i + 3}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <div className="recycler-header">
                  <div className="recycler-avatar">
                    {recycler.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
                  </div>
                  <div className="recycler-info">
                    <h3>{recycler.name}</h3>
                    <div className="recycler-meta">
                      <span className="recycler-distance">
                        <MapPin size={13} /> {recycler.distance} km
                      </span>
                      <span className="recycler-rating">
                        <Star size={13} fill="var(--color-accent-400)" /> {recycler.rating}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="recycler-address">{recycler.address}</p>

                <div className="recycler-materials">
                  {recycler.materials.map(mat => {
                    const cat = WASTE_CATEGORIES[mat];
                    return (
                      <span
                        key={mat}
                        className="material-tag"
                        style={{ background: `${cat.color}15`, color: cat.color, borderColor: `${cat.color}30` }}
                      >
                        {cat.emoji} {cat.label}
                      </span>
                    );
                  })}
                </div>

                <div className="recycler-actions">
                  <a href={`tel:${recycler.phone}`} className="btn btn-primary" style={{ flex: 1 }}>
                    <Phone size={14} /> Contact
                  </a>
                  <a
                    href={`https://maps.google.com/?q=${recycler.lat},${recycler.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    <MapPin size={14} /> Directions
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {sortedRecyclers.length === 0 && (
            <div className="empty-state">
              <p>No recyclers found for this material type.</p>
              <button className="btn btn-secondary" onClick={() => setActiveFilter('all')}>
                Show All Recyclers
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <style>{`
        .recyclers-page { padding-bottom: var(--space-16); }

        .filter-bar {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-8);
          overflow-x: auto;
          padding-bottom: var(--space-2);
          -webkit-overflow-scrolling: touch;
        }
        .filter-bar::-webkit-scrollbar { display: none; }
        .filter-chip {
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-full);
          font-size: 0.8125rem;
          font-weight: 600;
          white-space: nowrap;
          background: var(--surface-glass);
          border: 1px solid var(--surface-glass-border);
          color: var(--text-muted);
          transition: all var(--transition-fast);
        }
        .filter-chip:hover {
          background: var(--surface-glass-hover);
          color: var(--text-primary);
        }
        .filter-chip.active {
          background: rgba(16, 185, 129, 0.15);
          border-color: rgba(16, 185, 129, 0.3);
          color: var(--color-primary-400);
        }

        .recycler-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: var(--space-6);
        }
        .recycler-card {
          padding: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }
        .recycler-header {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }
        .recycler-avatar {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--color-primary-600), var(--color-primary-400));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.875rem;
          flex-shrink: 0;
        }
        .recycler-info h3 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: var(--space-1);
        }
        .recycler-meta {
          display: flex;
          gap: var(--space-4);
          font-size: 0.8125rem;
          color: var(--text-muted);
        }
        .recycler-distance, .recycler-rating {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }
        .recycler-rating svg { color: var(--color-accent-400); }
        .recycler-address {
          font-size: 0.8125rem;
          color: var(--text-muted);
        }
        .recycler-materials {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }
        .material-tag {
          padding: var(--space-1) var(--space-2);
          border-radius: var(--radius-full);
          font-size: 0.6875rem;
          font-weight: 600;
          border: 1px solid;
        }
        .recycler-actions {
          display: flex;
          gap: var(--space-3);
          margin-top: auto;
        }
        .recycler-actions .btn {
          font-size: 0.8125rem;
          padding: var(--space-2) var(--space-4);
        }

        .empty-state {
          text-align: center;
          padding: var(--space-16) 0;
          color: var(--text-muted);
        }
        .empty-state p {
          margin-bottom: var(--space-4);
        }

        @media (max-width: 768px) {
          .recycler-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
