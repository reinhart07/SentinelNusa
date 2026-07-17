import { useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { iuuPredictions, modelStats } from '../data/natunaData'

export default function Detection() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = iuuPredictions.filter(p => {
    if (filter === 'iuu') return p.iuu
    if (filter === 'normal') return !p.iuu
    return true
  })

  const iuuCount = iuuPredictions.filter(p => p.iuu).length
  const normalCount = iuuPredictions.filter(p => !p.iuu).length

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>IUU Detection</h1>
          <p style={styles.subtitle}>Random Forest Model — Natuna Sea</p>
        </div>
        <div style={styles.modelBadge}>
          <span style={styles.badgeLabel}>Model AUC-ROC</span>
          <span style={styles.badgeValue}>{modelStats.auc}</span>
        </div>
      </div>

      {/* Summary cards */}
      <div style={styles.summaryRow}>
        {[
          { label: 'Total Analyzed', value: iuuPredictions.length, color: 'var(--accent-primary)' },
          { label: 'IUU Suspected', value: iuuCount, color: 'var(--accent-danger)' },
          { label: 'Normal', value: normalCount, color: 'var(--accent-success)' },
          { label: 'IUU Rate', value: `${((iuuCount / iuuPredictions.length) * 100).toFixed(1)}%`, color: 'var(--accent-warning)' },
        ].map((s, i) => (
          <div key={i} style={styles.summaryCard}>
            <div style={{ ...styles.summaryValue, color: s.color }}>{s.value}</div>
            <div style={styles.summaryLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={styles.mainGrid}>
        {/* Map */}
        <div style={styles.mapWrapper}>
          <div style={styles.mapHeader}>
            <span style={styles.mapTitle}>IUU Detection Map</span>
            <div style={styles.filterBtns}>
              {['all', 'iuu', 'normal'].map(f => (
                <button
                  key={f}
                  style={{
                    ...styles.filterBtn,
                    background: filter === f
                      ? (f === 'iuu' ? 'var(--accent-danger)' : f === 'normal' ? 'var(--accent-success)' : 'var(--accent-primary)')
                      : 'transparent',
                    color: filter === f ? '#000' : 'var(--text-secondary)',
                    borderColor: f === 'iuu' ? 'var(--accent-danger)' : f === 'normal' ? 'var(--accent-success)' : 'var(--border)',
                  }}
                  onClick={() => setFilter(f)}
                >
                  {f === 'all' ? 'All' : f === 'iuu' ? 'IUU Suspected' : 'Normal'}
                </button>
              ))}
            </div>
          </div>

          <MapContainer center={[4.0, 107.0]} zoom={7} style={styles.map}>
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; CartoDB'
            />
            {filtered.map((p, i) => (
              <CircleMarker
                key={i}
                center={[p.lat, p.lon]}
                radius={p.iuu ? 8 : 5}
                pathOptions={{
                  color: p.iuu ? '#ff3b5c' : '#00ff88',
                  fillColor: p.iuu ? '#ff3b5c' : '#00ff88',
                  fillOpacity: 0.75,
                  weight: p.iuu ? 2 : 1,
                }}
                eventHandlers={{ click: () => setSelected(p) }}
              >
                <Popup>
                  <div style={popupStyle}>
                    <b style={{ color: p.iuu ? '#ff3b5c' : '#00ff88' }}>
                      {p.iuu ? 'IUU SUSPECTED' : 'NORMAL'}
                    </b><br />
                    Flag: {p.flag}<br />
                    Gear: {p.gear}<br />
                    VIIRS Detections: {p.viirs}<br />
                    IUU Probability: {(p.prob * 100).toFixed(1)}%
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>

          <div style={styles.mapLegend}>
            <div style={styles.legItem}>
              <span style={{ ...styles.legDot, background: '#ff3b5c' }}></span>
              IUU Suspected
            </div>
            <div style={styles.legItem}>
              <span style={{ ...styles.legDot, background: '#00ff88' }}></span>
              Normal
            </div>
          </div>
        </div>

        {/* Vessel list */}
        <div style={styles.listWrapper}>
          <div style={styles.listHeader}>
            <span style={styles.listTitle}>Vessel Records</span>
            <span style={styles.listCount}>{filtered.length} results</span>
          </div>
          <div style={styles.list}>
            {filtered.map((p, i) => (
              <div
                key={i}
                style={{
                  ...styles.listItem,
                  borderLeft: `3px solid ${p.iuu ? 'var(--accent-danger)' : 'var(--accent-success)'}`,
                  background: selected === p ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                }}
                onClick={() => setSelected(p)}
              >
                <div style={styles.listItemTop}>
                  <span style={{
                    ...styles.listBadge,
                    background: p.iuu ? 'rgba(255,59,92,0.15)' : 'rgba(0,255,136,0.1)',
                    color: p.iuu ? 'var(--accent-danger)' : 'var(--accent-success)',
                    borderColor: p.iuu ? 'var(--accent-danger)' : 'var(--accent-success)',
                  }}>
                    {p.iuu ? 'IUU' : 'OK'}
                  </span>
                  <span style={styles.listFlag}>{p.flag}</span>
                  <span style={styles.listProb}>{(p.prob * 100).toFixed(0)}%</span>
                </div>
                <div style={styles.listGear}>{p.gear}</div>
                <div style={styles.listCoord}>
                  {p.lat.toFixed(2)}°N, {p.lon.toFixed(2)}°E | VIIRS: {p.viirs}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Model evaluation image */}
      <div style={styles.evalCard}>
        <div style={styles.evalTitle}>Model Evaluation</div>
        <img src="/model_evaluation.png" alt="Model Evaluation" style={styles.evalImg} />
      </div>

      <style>{`
        .leaflet-popup-content-wrapper {
          background: #021428 !important;
          border: 1px solid #0a3855 !important;
          color: #e8f4f8 !important;
        }
        .leaflet-popup-tip { background: #021428 !important; }
      `}</style>
    </div>
  )
}

const popupStyle = {
  fontFamily: 'Rajdhani, sans-serif',
  fontSize: 13,
  lineHeight: 1.8,
  color: '#e8f4f8',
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 28,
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
  modelBadge: {
    padding: '10px 16px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-bright)',
    borderRadius: 10,
    textAlign: 'center',
  },
  badgeLabel: {
    display: 'block',
    fontSize: 10,
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: 1,
    marginBottom: 4,
  },
  badgeValue: {
    fontFamily: 'var(--font-display)',
    fontSize: 22,
    fontWeight: 700,
    color: 'var(--accent-primary)',
  },
  summaryRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
    marginBottom: 24,
  },
  summaryCard: {
    padding: '20px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    textAlign: 'center',
  },
  summaryValue: {
    fontFamily: 'var(--font-display)',
    fontSize: 26,
    fontWeight: 700,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 320px',
    gap: 20,
    marginBottom: 24,
  },
  mapWrapper: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  mapHeader: {
    padding: '12px 16px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mapTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--text-secondary)',
    letterSpacing: 0.5,
  },
  filterBtns: {
    display: 'flex',
    gap: 4,
  },
  filterBtn: {
    padding: '4px 10px',
    border: '1px solid',
    borderRadius: 5,
    fontSize: 11,
    fontFamily: 'var(--font-ui)',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  map: {
    height: 400,
    width: '100%',
  },
  mapLegend: {
    padding: '10px 16px',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    gap: 20,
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
    width: 10,
    height: 10,
    borderRadius: '50%',
    display: 'inline-block',
  },
  listWrapper: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  listHeader: {
    padding: '12px 16px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--text-secondary)',
    letterSpacing: 0.5,
  },
  listCount: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  list: {
    flex: 1,
    overflowY: 'auto',
    maxHeight: 430,
  },
  listItem: {
    padding: '12px 16px',
    borderBottom: '1px solid var(--border)',
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
  listItemTop: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  listBadge: {
    padding: '1px 6px',
    border: '1px solid',
    borderRadius: 4,
    fontSize: 10,
    fontFamily: 'var(--font-mono)',
    fontWeight: 700,
    letterSpacing: 0.5,
  },
  listFlag: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--text-primary)',
    fontWeight: 700,
  },
  listProb: {
    marginLeft: 'auto',
    fontFamily: 'var(--font-display)',
    fontSize: 14,
    color: 'var(--accent-primary)',
    fontWeight: 700,
  },
  listGear: {
    fontSize: 12,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
    marginBottom: 2,
  },
  listCoord: {
    fontSize: 10,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  evalCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    overflow: 'hidden',
  },
  evalTitle: {
    padding: '12px 16px',
    borderBottom: '1px solid var(--border)',
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--text-secondary)',
    letterSpacing: 0.5,
  },
  evalImg: {
    width: '100%',
    display: 'block',
  },
}