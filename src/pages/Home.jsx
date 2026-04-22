import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, Camera, Sparkles, ArrowRight, Recycle, TrendingUp, Users, Zap, Image as ImageIcon, X } from 'lucide-react';
import { classifyWaste, getLoadingMessage } from '../utils/classifier';
import { useApp } from '../context/AppContext';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }),
};

const stats = [
  { icon: Recycle, value: '12,000+', label: 'Items Classified' },
  { icon: TrendingUp, value: '₹2.4L', label: 'Value Recovered' },
  { icon: Users, value: '3,200+', label: 'Active Users' },
];

const steps = [
  { icon: Upload, title: 'Upload', desc: 'Drop or capture a waste image' },
  { icon: Zap, title: 'AI Analyzes', desc: 'Instant waste classification' },
  { icon: Sparkles, title: 'Get Value', desc: 'See worth & reuse ideas' },
];

export default function Home() {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const navigate = useNavigate();
  const { dispatch } = useApp();

  const onDrop = useCallback((acceptedFiles) => {
    const f = acceptedFiles[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'] },
    maxFiles: 1,
    multiple: false,
  });

  const clearImage = () => {
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setAnalyzing(true);
    setLoadingStep(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((s) => (s + 1) % 6);
    }, 400);

    try {
      const result = await classifyWaste(file);
      clearInterval(stepInterval);
      dispatch({
        type: 'ADD_UPLOAD',
        payload: {
          ...result,
          imageUrl: preview,
        },
      });
      navigate('/results');
    } catch (err) {
      clearInterval(stepInterval);
      console.error('Classification error:', err);
      setAnalyzing(false);
    }
  };

  return (
    <div className="page home-page">
      {/* Hero Section */}
      <section className="hero container">
        <motion.div className="hero-content" initial="hidden" animate="visible">
          <motion.span className="tag tag-green" variants={fadeUp} custom={0}>
            <Sparkles size={12} /> AI-Powered Waste Analysis
          </motion.span>
          <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
            Turn <span className="hero-gradient-text">Waste</span> Into <span className="hero-gradient-text">Worth</span>
          </motion.h1>
          <motion.p className="hero-subtitle" variants={fadeUp} custom={2}>
            Upload any waste item — get instant AI classification, resale value estimates, creative reuse ideas, and nearby recycler matches.
          </motion.p>

          {/* Upload Zone */}
          <motion.div variants={fadeUp} custom={3} className="upload-section">
            {!preview ? (
              <div
                {...getRootProps()}
                className={`upload-zone ${isDragActive ? 'upload-zone-active' : ''}`}
              >
                <input {...getInputProps()} />
                <div className="upload-zone-content">
                  <div className="upload-icon-ring animate-pulse-glow">
                    <Upload size={32} />
                  </div>
                  <h3>Drop your waste image here</h3>
                  <p>or click to browse • supports JPG, PNG, WebP</p>
                  <div className="upload-divider">
                    <span>or</span>
                  </div>
                  <button className="btn btn-secondary" onClick={(e) => e.stopPropagation()}>
                    <Camera size={16} /> Use Camera
                  </button>
                </div>
              </div>
            ) : (
              <div className="preview-section">
                <div className="preview-image-wrapper">
                  <img src={preview} alt="Waste preview" className="preview-image" />
                  <button className="preview-remove" onClick={clearImage}>
                    <X size={16} />
                  </button>
                </div>
                <button
                  className="btn btn-primary btn-lg analyze-btn"
                  onClick={handleAnalyze}
                  disabled={analyzing}
                >
                  {analyzing ? (
                    <>
                      <span className="analyze-spinner" />
                      {getLoadingMessage(loadingStep)}
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Analyze My Waste
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="how-section container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" style={{ textAlign: 'center', marginBottom: 'var(--space-2)' }} variants={fadeUp} custom={0}>
            How It Works
          </motion.h2>
          <motion.p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto var(--space-10)' }} variants={fadeUp} custom={1}>
            Three simple steps to turn waste into value
          </motion.p>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <motion.div key={i} className="step-card glass-card" variants={fadeUp} custom={i + 2}>
                <div className="step-number">{i + 1}</div>
                <div className="step-icon-wrap">
                  <step.icon size={28} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="stats-section container">
        <motion.div
          className="stats-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat, i) => (
            <motion.div key={i} className="stat-card glass-card" variants={fadeUp} custom={i}>
              <stat.icon size={24} className="stat-icon" />
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <style>{`
        .home-page { padding-bottom: 0; }

        /* Hero */
        .hero {
          min-height: calc(100vh - var(--navbar-height));
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-8) var(--space-6);
        }
        .hero-content {
          max-width: 700px;
          text-align: center;
          width: 100%;
        }
        .hero-title {
          font-size: clamp(2.25rem, 6vw, 3.75rem);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin: var(--space-4) 0;
          color: var(--text-primary);
        }
        .hero-gradient-text {
          background: linear-gradient(135deg, var(--color-primary-400), var(--color-accent-400));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-subtitle {
          font-size: 1.125rem;
          color: var(--text-muted);
          max-width: 550px;
          margin: 0 auto var(--space-8);
          line-height: 1.7;
        }

        /* Upload Zone */
        .upload-section {
          width: 100%;
          max-width: 560px;
          margin: 0 auto;
        }
        .upload-zone {
          border: 2px dashed rgba(16, 185, 129, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--space-12) var(--space-8);
          cursor: pointer;
          transition: all var(--transition-base);
          background: rgba(16, 185, 129, 0.03);
        }
        .upload-zone:hover, .upload-zone-active {
          border-color: var(--color-primary-400);
          background: rgba(16, 185, 129, 0.06);
          box-shadow: var(--shadow-glow);
        }
        .upload-zone-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
        }
        .upload-zone-content h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .upload-zone-content p {
          font-size: 0.875rem;
          color: var(--text-muted);
        }
        .upload-icon-ring {
          width: 72px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.1);
          border: 2px solid rgba(16, 185, 129, 0.2);
          color: var(--color-primary-400);
          margin-bottom: var(--space-2);
        }
        .upload-divider {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          width: 100%;
          max-width: 200px;
          color: var(--text-muted);
          font-size: 0.8125rem;
        }
        .upload-divider::before, .upload-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.08);
        }

        /* Preview */
        .preview-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-6);
        }
        .preview-image-wrapper {
          position: relative;
          border-radius: var(--radius-2xl);
          overflow: hidden;
          border: 2px solid rgba(16, 185, 129, 0.2);
          box-shadow: var(--shadow-glow);
          max-width: 400px;
          width: 100%;
        }
        .preview-image {
          width: 100%;
          max-height: 320px;
          object-fit: cover;
          display: block;
        }
        .preview-remove {
          position: absolute;
          top: var(--space-3);
          right: var(--space-3);
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(8px);
          border-radius: 50%;
          color: white;
          transition: all var(--transition-fast);
        }
        .preview-remove:hover {
          background: var(--color-danger);
        }
        .analyze-btn {
          min-width: 260px;
        }
        .analyze-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin-slow 0.8s linear infinite;
        }

        /* Steps */
        .how-section {
          padding: var(--space-20) var(--space-6) var(--space-16);
        }
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }
        .step-card {
          padding: var(--space-8) var(--space-6);
          text-align: center;
          position: relative;
        }
        .step-number {
          position: absolute;
          top: var(--space-4);
          right: var(--space-4);
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(16, 185, 129, 0.1);
          border-radius: 50%;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--color-primary-400);
        }
        .step-icon-wrap {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--color-primary-600), var(--color-primary-400));
          border-radius: var(--radius-xl);
          color: white;
          margin: 0 auto var(--space-4);
        }
        .step-card h3 {
          font-size: 1.0625rem;
          font-weight: 700;
          margin-bottom: var(--space-2);
        }
        .step-card p {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        /* Stats */
        .stats-section {
          padding: 0 var(--space-6) var(--space-20);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }
        .stat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-8) var(--space-6);
          text-align: center;
        }
        .stat-icon { color: var(--color-primary-400); }
        .stat-value {
          font-size: 1.75rem;
          font-weight: 900;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .stat-label {
          font-size: 0.8125rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .steps-grid, .stats-grid { grid-template-columns: 1fr; }
          .hero { min-height: auto; padding-top: var(--space-12); }
          .upload-zone { padding: var(--space-8) var(--space-4); }
        }
      `}</style>
    </div>
  );
}
