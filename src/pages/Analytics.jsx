import { modelStats, monthlyTrend, flagDistribution } from '../data/natunaData'

export default function Analytics() {
  const maxTrend = Math.max(...monthlyTrend.map(m => m.iuu + m.normal))

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Analytics</h1>
        <p style={styles.subtitle}>Model Performance & Fishing Pattern Analysis</p>
      </div>

      {/* Model metrics */}
      <div style={styles.metricsGrid}>
        {[
          { label: 'Accuracy', value: modelStats.accuracy, suffix: '%', color: 'var(--accent-primary)' },
          { label: 'Precision', value: modelStats.precision, suffix: '%', color: 'var(--accent-secondary)' },
          { label: 'Recall', value: modelStats.recall, suffix: '%', color: 'var(--accent-warning)' },
          { label: 'F1-Score', value: modelStats.f1, suffix: '%', color: 'var(--accent-success)' },
        ].map((m, i) => (
          <div key={i} style={styles.metricCard}>
            <div style={styles.metricLabel}>{m.label}</div>
            <div style={{ ...styles.metricValue, color: m.color }}>
              {m.value}{m.suffix}
            </div>
            <div style={styles.metricBar}>
              <div style={{
                ...styles.metricBarFill,
                width: `${m.value}%`,
                background: m.color,
              }}></div>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.chartsGrid}>
        {/* Monthly trend */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Monthly Vessel Detection Trend</div>
          <div style={styles.barChart}>
            {monthlyTrend.map((m, i) => (
              <div key={i} style={styles.barGroup}>
                <div style={styles.bars}>
                  <div style={styles.barWrap}>
                    <div style={{
                      ...styles.bar,
                      height: `${(m.iuu / maxTrend) * 160}px`,
                      background: 'var(--accent-danger)',
                    }}></div>
                    <span style={styles.barVal}>{m.iuu}</span>
                  </div>
                  <div style={styles.barWrap}>
                    <div style={{
                      ...styles.bar,
                      height: `${(m.normal / maxTrend) * 160}px`,
                      background: 'var(--accent-primary)',
                    }}></div>
                    <span style={styles.barVal}>{m.normal}</span>
                  </div>
                </div>
                <div style={styles.barLabel}>{m.month}</div>
              </div>
            ))}
          </div>
          <div style={styles.chartLegend}>
            <div style={styles.legItem}>
              <span style={{ ...styles.legDot, background: 'var(--accent-danger)' }}></span>
              IUU Suspected
            </div>
            <div style={styles.legItem}>
              <span style={{ ...styles.legDot, background: 'var(--accent-primary)' }}></span>
              Normal
            </div>
          </div>
        </div>

        {/* Flag distribution */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>IUU by Flag State</div>
          <div style={styles.flagList}>
            {flagDistribution.map((f, i) => (
              <div key={i} style={styles.flagItem}>
                <div style={styles.flagTop}>
                  <span style={styles.flagName}>{f.flag}</span>
                  <span style={styles.flagCount}>{f.count} vessels</span>
                  <span style={styles.flagPct}>{f.percent}%</span>
                </div>
                <div style={styles.flagBar}>
                  <div style={{
                    ...styles.flagBarFill,
                    width: `${f.percent}%`,
                    background: i === 0 ? 'var(--accent-danger)'
                               : i === 1 ? 'var(--accent-warning)'
                               : i === 2 ? 'var(--accent-success)'
                               : 'var(--text-muted)',
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model info */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Model Configuration</div>
          <div style={styles.infoList}>
            {[
              { k: 'Algorithm', v: 'Random Forest Classifier' },
              { k: 'Estimators', v: '100 trees' },
              { k: 'Max Depth', v: '10 levels' },
              { k: 'Features', v: '10 input features' },
              { k: 'Class Weight', v: 'Balanced (imbalanced)' },
              { k: 'AUC-ROC', v: modelStats.auc },
              { k: 'Training Data', v: 'GFW 2024 + VIIRS Jan-Mar 2026' },
              { k: 'Coverage', v: 'Indonesian EEZ' },
            ].map((item, i) => (
              <div key={i} style={styles.infoRow}>
                <span style={styles.infoKey}>{item.k}</span>
                <span style={styles.infoVal}>{item.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Feature importance visual */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Top Features (Estimated Importance)</div>
          <div style={styles.featList}>
            {[
              { name: 'VIIRS Detections', score: 0.28, color: 'var(--accent-warning)' },
              { name: 'VIIRS Avg Radiance', score: 0.22, color: 'var(--accent-warning)' },
              { name: 'Flag (Country)', score: 0.18, color: 'var(--accent-danger)' },
              { name: 'Fishing Hours', score: 0.14, color: 'var(--accent-primary)' },
              { name: 'Grid Latitude', score: 0.09, color: 'var(--accent-secondary)' },
              { name: 'Gear Type', score: 0.06, color: 'var(--accent-success)' },
              { name: 'MMSI Count', score: 0.03, color: 'var(--text-muted)' },
            ].map((f, i) => (
              <div key={i} style={styles.featRow}>
                <span style={styles.featName}>{f.name}</span>
                <div style={styles.featBar}>
                  <div style={{
                    ...styles.featBarFill,
                    width: `${f.score * 250}px`,
                    background: f.color,
                  }}></div>
                </div>
                <span style={{ ...styles.featScore, color: f.color }}>
                  {(f.score * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notebook outputs */}
      <div style={styles.imgCard}>
        <div style={styles.imgTitle}>Model Evaluation — Feature Importance & Confusion Matrix</div>
        <img src="/model_evaluation.png" alt="Model Evaluation" style={styles.img} />
      </div>
    </div>
  )
}

const styles = {
  page: {
    paddingTop: 64,
    minHeight: '100vh',
    padding: '80px 24px 40px',
    maxWidth: 1280,
    margin: '0 auto',
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
    marginTop: 4,
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
    marginBottom: 24,
  },
  metricCard: {
    padding: '20px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
  },
  metricLabel: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  metricValue: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 12,
  },
  metricBar: {
    height: 4,
    background: 'var(--border)',
    borderRadius: 2,
  },
  metricBarFill: {
    height: '100%',
    borderRadius: 2,
    transition: 'width 0.6s ease',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 20,
    marginBottom: 24,
  },
  chartCard: {
    padding: '24px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
  },
  chartTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--text-secondary)',
    letterSpacing: 0.5,
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  barChart: {
    display: 'flex',
    gap: 20,
    alignItems: 'flex-end',
    height: 200,
    padding: '0 8px',
  },
  barGroup: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  bars: {
    display: 'flex',
    gap: 6,
    alignItems: 'flex-end',
    flex: 1,
    width: '100%',
    justifyContent: 'center',
  },
  barWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  bar: {
    width: 28,
    borderRadius: '4px 4px 0 0',
    transition: 'height 0.5s ease',
    minHeight: 4,
  },
  barVal: {
    fontSize: 10,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  barLabel: {
    fontSize: 11,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-mono)',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  chartLegend: {
    display: 'flex',
    gap: 16,
    marginTop: 16,
    justifyContent: 'center',
  },
  legItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 12,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
  },
  legDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
  },
  flagList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  flagItem: {},
  flagTop: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 6,
  },
  flagName: {
    fontFamily: 'var(--font-display)',
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--text-primary)',
    width: 50,
  },
  flagCount: {
    fontSize: 12,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
    flex: 1,
  },
  flagPct: {
    fontFamily: 'var(--font-mono)',
    fontSize: 13,
    color: 'var(--accent-primary)',
    fontWeight: 700,
  },
  flagBar: {
    height: 6,
    background: 'var(--border)',
    borderRadius: 3,
  },
  flagBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid var(--border)',
  },
  infoKey: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
  },
  infoVal: {
    fontSize: 13,
    color: 'var(--accent-primary)',
    fontFamily: 'var(--font-mono)',
    fontWeight: 700,
  },
  featList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  featRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  featName: {
    fontSize: 12,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
    width: 140,
    flexShrink: 0,
  },
  featBar: {
    flex: 1,
    height: 6,
    background: 'var(--border)',
    borderRadius: 3,
  },
  featBarFill: {
    height: '100%',
    borderRadius: 3,
    maxWidth: '100%',
  },
  featScore: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    fontWeight: 700,
    width: 32,
    textAlign: 'right',
  },
  imgCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    overflow: 'hidden',
  },
  imgTitle: {
    padding: '12px 16px',
    borderBottom: '1px solid var(--border)',
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--text-secondary)',
    letterSpacing: 0.5,
  },
  img: {
    width: '100%',
    display: 'block',
  },
}