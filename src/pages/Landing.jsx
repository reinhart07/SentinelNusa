import { useNavigate } from 'react-router-dom'
import { modelStats } from '../data/natunaData'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      {/* Grid background */}
      <div style={styles.gridBg}></div>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.tag}>
            <span style={styles.tagDot}></span>
            Indonesia Aerospace Hackathon 2026
          </div>

          <h1 style={styles.title}>
            SENTINEL<br />
            <span style={styles.titleAccent}>NUSA</span>
          </h1>

          <p style={styles.subtitle}>
            AI-Powered Maritime Surveillance Platform for detecting Illegal,
            Unreported, and Unregulated (IUU) fishing in Indonesian waters
            using Sentinel-1 SAR, NASA VIIRS, and Global Fishing Watch data.
          </p>

          <div style={styles.btnGroup}>
            <button style={styles.btnPrimary} onClick={() => navigate('/dashboard')}>
              Launch Dashboard
            </button>
            <button style={styles.btnSecondary} onClick={() => navigate('/detection')}>
              View Detections
            </button>
          </div>

          {/* Stats row */}
          <div style={styles.statsRow}>
            {[
              { label: 'Vessels Monitored', value: modelStats.totalVessels.toLocaleString() },
              { label: 'IUU Suspected', value: modelStats.iuuSuspected },
              { label: 'Dark Vessels', value: modelStats.darkVessels },
              { label: 'Model Accuracy', value: `${modelStats.accuracy}%` },
            ].map((s, i) => (
              <div key={i} style={styles.statCard}>
                <div style={styles.statValue}>{s.value}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div style={styles.heroRight}>
          <div style={styles.radarRing}></div>
          <div style={styles.radarRing2}></div>
          <div style={styles.radarCenter}>
            <span style={styles.radarIcon}>◈</span>
          </div>
          <div style={styles.radarLabel}>NATUNA SEA SURVEILLANCE</div>
        </div>
      </section>

      {/* Data Sources */}
      <section style={styles.section}>
        <div style={styles.sectionInner}>
          <h2 style={styles.sectionTitle}>Data Sources</h2>
          <div style={styles.sourceGrid}>
            {[
              {
                icon: '🛰',
                title: 'ESA Sentinel-1 SAR',
                desc: 'All-weather, day/night synthetic aperture radar imagery for vessel detection in Natuna Sea.',
                tag: 'Active'
              },
              {
                icon: '🌙',
                title: 'NASA VIIRS VBD',
                desc: 'Nighttime light detection to identify fishing vessels using lights to attract catch.',
                tag: 'Jan-Mar 2026'
              },
              {
                icon: '📡',
                title: 'Global Fishing Watch',
                desc: 'AIS-based apparent fishing effort data covering 190,000+ unique vessels (2012-2024).',
                tag: '1.08M Records'
              },
              {
                icon: '🤖',
                title: 'Grok AI (xAI)',
                desc: 'Maritime intelligence chatbot for natural language analysis of vessel activity and patterns.',
                tag: 'Integrated'
              },
            ].map((s, i) => (
              <div key={i} style={styles.sourceCard}>
                <div style={styles.sourceIcon}>{s.icon}</div>
                <div style={styles.sourceTag}>{s.tag}</div>
                <h3 style={styles.sourceTitle}>{s.title}</h3>
                <p style={styles.sourceDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ ...styles.section, background: 'var(--bg-secondary)' }}>
        <div style={styles.sectionInner}>
          <h2 style={styles.sectionTitle}>How It Works</h2>
          <div style={styles.stepsRow}>
            {[
              { num: '01', title: 'Satellite Data Ingestion', desc: 'Sentinel-1 SAR and NASA VIIRS data are continuously processed for the Indonesian EEZ.' },
              { num: '02', title: 'AI Detection', desc: 'Random Forest model analyzes 10 features to classify vessels as normal or IUU suspected.' },
              { num: '03', title: 'Dark Vessel Identification', desc: 'Cross-referencing VIIRS detections with AIS data to identify vessels without transponders.' },
              { num: '04', title: 'Alert & Report', desc: 'Suspected IUU vessels flagged on interactive map with probability scores and vessel details.' },
            ].map((s, i) => (
              <div key={i} style={styles.step}>
                <div style={styles.stepNum}>{s.num}</div>
                <h3 style={styles.stepTitle}>{s.title}</h3>
                <p style={styles.stepDesc}>{s.desc}</p>
                {i < 3 && <div style={styles.stepArrow}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>Protecting Indonesia's Maritime Sovereignty</h2>
        <p style={styles.ctaDesc}>
          Indonesia loses an estimated USD 3 billion annually to IUU fishing.
          SentinelNusa leverages space technology to monitor 6.3 million km² of Indonesian waters.
        </p>
        <button style={styles.btnPrimary} onClick={() => navigate('/dashboard')}>
          Explore the Platform
        </button>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.05); opacity: 1; }
        }
        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes spin2 {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(-360deg); }
        }
      `}</style>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    paddingTop: 64,
    position: 'relative',
    overflow: 'hidden',
  },
  gridBg: {
    position: 'fixed',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px',
    pointerEvents: 'none',
    zIndex: 0,
  },
  hero: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '80px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 40,
    position: 'relative',
    zIndex: 1,
  },
  heroInner: {
    flex: 1,
    maxWidth: 620,
  },
  tag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 14px',
    border: '1px solid var(--border-bright)',
    borderRadius: 20,
    fontSize: 12,
    fontFamily: 'var(--font-mono)',
    color: 'var(--accent-primary)',
    marginBottom: 28,
    letterSpacing: 0.5,
  },
  tagDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'var(--accent-success)',
    boxShadow: '0 0 6px var(--accent-success)',
    animation: 'pulse 2s infinite',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(52px, 8vw, 88px)',
    fontWeight: 800,
    lineHeight: 0.9,
    color: 'var(--text-primary)',
    marginBottom: 24,
    letterSpacing: -2,
  },
  titleAccent: {
    color: 'var(--accent-primary)',
    textShadow: '0 0 40px rgba(0, 212, 255, 0.4)',
  },
  subtitle: {
    fontSize: 16,
    color: 'var(--text-secondary)',
    lineHeight: 1.8,
    marginBottom: 36,
    fontFamily: 'var(--font-ui)',
    maxWidth: 520,
  },
  btnGroup: {
    display: 'flex',
    gap: 12,
    marginBottom: 48,
    flexWrap: 'wrap',
  },
  btnPrimary: {
    padding: '14px 28px',
    background: 'var(--accent-primary)',
    color: '#000',
    border: 'none',
    borderRadius: 8,
    fontFamily: 'var(--font-display)',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 1,
    boxShadow: '0 0 20px rgba(0, 212, 255, 0.4)',
    transition: 'all 0.2s',
  },
  btnSecondary: {
    padding: '14px 28px',
    background: 'transparent',
    color: 'var(--accent-primary)',
    border: '1px solid var(--accent-primary)',
    borderRadius: 8,
    fontFamily: 'var(--font-display)',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 1,
    transition: 'all 0.2s',
  },
  statsRow: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
  },
  statCard: {
    padding: '16px 20px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    minWidth: 120,
  },
  statValue: {
    fontFamily: 'var(--font-display)',
    fontSize: 24,
    fontWeight: 700,
    color: 'var(--accent-primary)',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
    letterSpacing: 0.5,
  },
  heroRight: {
    width: 360,
    height: 360,
    position: 'relative',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarRing: {
    position: 'absolute',
    top: '50%', left: '50%',
    width: 340, height: 340,
    border: '1px solid rgba(0, 212, 255, 0.2)',
    borderRadius: '50%',
    animation: 'spin 12s linear infinite',
    borderTopColor: 'var(--accent-primary)',
  },
  radarRing2: {
    position: 'absolute',
    top: '50%', left: '50%',
    width: 240, height: 240,
    border: '1px solid rgba(0, 212, 255, 0.15)',
    borderRadius: '50%',
    animation: 'spin2 8s linear infinite',
    borderBottomColor: 'rgba(0, 102, 255, 0.6)',
  },
  radarCenter: {
    width: 80, height: 80,
    background: 'var(--bg-card)',
    border: '2px solid var(--accent-primary)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)',
    zIndex: 1,
  },
  radarIcon: {
    fontSize: 32,
    color: 'var(--accent-primary)',
  },
  radarLabel: {
    position: 'absolute',
    bottom: 10,
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    color: 'var(--text-muted)',
    letterSpacing: 2,
  },
  section: {
    padding: '80px 0',
    position: 'relative',
    zIndex: 1,
  },
  sectionInner: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '0 24px',
  },
  sectionTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 40,
    letterSpacing: 1,
  },
  sourceGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 20,
  },
  sourceCard: {
    padding: '28px 24px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    position: 'relative',
    transition: 'border-color 0.2s',
  },
  sourceIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  sourceTag: {
    display: 'inline-block',
    padding: '2px 8px',
    background: 'rgba(0, 212, 255, 0.1)',
    border: '1px solid rgba(0, 212, 255, 0.2)',
    borderRadius: 4,
    fontSize: 10,
    fontFamily: 'var(--font-mono)',
    color: 'var(--accent-primary)',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  sourceTitle: {
    fontFamily: 'var(--font-ui)',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 8,
  },
  sourceDesc: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
  },
  stepsRow: {
    display: 'flex',
    gap: 0,
    position: 'relative',
    flexWrap: 'wrap',
  },
  step: {
    flex: 1,
    minWidth: 200,
    padding: '28px 24px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    position: 'relative',
    margin: '0 8px',
  },
  stepNum: {
    fontFamily: 'var(--font-display)',
    fontSize: 36,
    fontWeight: 800,
    color: 'rgba(0, 212, 255, 0.15)',
    marginBottom: 12,
    lineHeight: 1,
  },
  stepTitle: {
    fontFamily: 'var(--font-ui)',
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 8,
  },
  stepDesc: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
  },
  stepArrow: {
    position: 'absolute',
    right: -20,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: 20,
    color: 'var(--accent-primary)',
    zIndex: 2,
  },
  cta: {
    padding: '100px 24px',
    textAlign: 'center',
    background: 'linear-gradient(180deg, transparent, rgba(0, 212, 255, 0.05))',
    position: 'relative',
    zIndex: 1,
  },
  ctaTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(24px, 4vw, 36px)',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 16,
    letterSpacing: 1,
  },
  ctaDesc: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    maxWidth: 560,
    margin: '0 auto 36px',
    lineHeight: 1.8,
  },
}