import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Leaf, Home, BarChart3, MapPin, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/recyclers', label: 'Recyclers', icon: MapPin },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { state } = useApp();

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          <div className="navbar-logo">
            <Leaf size={22} />
          </div>
          <span className="navbar-title">Waste<span className="navbar-title-accent">2</span>Worth</span>
        </Link>

        <div className="navbar-links">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`navbar-link ${location.pathname === to ? 'active' : ''}`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>

        <div className="navbar-right">
          <Link to="/profile" className="navbar-score">
            <Leaf size={14} />
            <span>{state.greenScore}</span>
          </Link>
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`navbar-mobile-link ${location.pathname === to ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={18} />
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(5, 13, 10, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: var(--navbar-height);
        }
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--text-primary);
          font-weight: 800;
          font-size: 1.25rem;
          text-decoration: none;
        }
        .navbar-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, var(--color-primary-600), var(--color-primary-400));
          border-radius: var(--radius-lg);
          color: white;
        }
        .navbar-title-accent {
          color: var(--color-primary-400);
        }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }
        .navbar-link {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-lg);
          color: var(--text-muted);
          font-size: 0.875rem;
          font-weight: 500;
          text-decoration: none;
          transition: all var(--transition-fast);
        }
        .navbar-link:hover {
          color: var(--text-primary);
          background: var(--surface-glass);
        }
        .navbar-link.active {
          color: var(--color-primary-400);
          background: rgba(16, 185, 129, 0.1);
        }
        .navbar-right {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }
        .navbar-score {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          padding: var(--space-1) var(--space-3);
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: var(--radius-full);
          color: var(--color-primary-400);
          font-size: 0.8125rem;
          font-weight: 700;
          text-decoration: none;
          transition: all var(--transition-fast);
        }
        .navbar-score:hover {
          background: rgba(16, 185, 129, 0.2);
          color: var(--color-primary-300);
        }
        .navbar-mobile-toggle {
          display: none;
          color: var(--text-primary);
          padding: var(--space-2);
        }
        .navbar-mobile-menu {
          overflow: hidden;
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: var(--space-2) var(--space-4);
        }
        .navbar-mobile-link {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          border-radius: var(--radius-lg);
          color: var(--text-muted);
          font-weight: 500;
          text-decoration: none;
          transition: all var(--transition-fast);
        }
        .navbar-mobile-link:hover, .navbar-mobile-link.active {
          color: var(--color-primary-400);
          background: rgba(16, 185, 129, 0.1);
        }
        @media (max-width: 768px) {
          .navbar-links { display: none; }
          .navbar-mobile-toggle { display: block; }
        }
      `}</style>
    </nav>
  );
}
