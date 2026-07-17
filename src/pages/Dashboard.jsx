import { useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { gfwPoints, viirsPoints, modelStats } from '../data/natunaData'

const GEAR_COLORS = {
  trawlers: '#ff3b5c',
  drifting_longlines: '#ffaa00',
  squid_jigger: '#aa44ff',
}

export default function Dashboard() {
  const [layer, setLayer] = useState('both')

  const statCards = [
    { label: 'Total Vessels', value: modelStats.totalVessels.toLocaleString(), color: 'var(--accent-primary)', icon: '⬡' },
    { label: 'IUU Suspected', value: modelStats.iuuSuspected, color: 'var(--accent-danger)', icon: '⚠' },
    { label: 'Dark Vessels', value: modelStats.darkVessels, color: 'var(--accent-warning)', icon: '◉' },
    { label: 'Coverage Area', value: modelStats.areaCoverage, color: 'var(--accent-success)', icon: '◈' },
    { label: 'Model Accuracy', value: `${modelStats.accuracy}%`, color: 'var(--accent-primary)', icon: '▲' },
    { label: 'AUC-ROC', value: modelStats.auc, color: 'var(--accent-secondary)', icon: '◆' },
  ]

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Maritime Dashboard</h1>
          <p style={styles.subtitle}>Natuna Sea — Real-time Vessel Monitoring</p>
        </div>
        <div style={styles.updateBadge}>
          <span style={styles.dot}></span>
          <span style={styles.updateText}>Data: Jan-Apr 2026</span>
        </div>
      </div>

      {/* Stat cards */}
      <div style={styles.statsGrid}>
        {statCards.map((s, i) => (
          <div key={i} style={styles.statCard}>
            <div style={{ ...styles.statIcon, color: s.color }}>{s.icon}</div>
            <div style={{ ...styles.statValue, color: s.color }}>{s.value}</div>
            <div style={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Map */}
      <div style={styles.mapWrapper}>
        <div style={styles.mapHeader}>
          <span style={styles.mapTitle}>Natuna Sea — Vessel Activity Map</span>
          <div style={styles.layerBtns}>
            {['both', 'gfw', 'viirs'].map(l => (
              <button
                key={l}
                style={{
                  ...styles.layerBtn,
                  background: layer === l ? 'var(--accent-primary)' : 'transparent',
                  color: layer === l ? '#000' : 'var(--text-secondary)',
                }}
                onClick={() => setLayer(l)}
              >
                {l === 'both' ? 'All Layers' : l === 'gfw' ? 'GFW AIS' : 'VIIRS Night'}
              </button>
            ))}
          </div>
        </div>

        <MapContainer
          center={[4.0, 107.0]}
          zoom={7}
          style={styles.map}
          zoomControl={true}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; CartoDB'
          />

          {/* GFW points */}
          {(layer === 'both' || layer === 'gfw') && gfwPoints.map((p, i) => (
            <CircleMarker
              key={`gfw-${i}`}
              center={[p.lat, p.lon]}
              radius={6}
              pathOptions={{
                color: GEAR_COLORS[p.gear] || '#00d4ff',
                fillColor: GEAR_COLORS[p.gear] || '#00d4ff',
                fillOpacity: 0.7,
                weight: 1,
              }}
            >
              <Popup>
                <div style={popupStyle}>
                  <b>GFW AIS Vessel</b><br />
                  Flag: {p.flag}<br />
                  Gear: {p.gear}<br />
                  Fishing Hours: {p.hours}h
                </div>
              </Popup>
            </CircleMarker>
          ))}

          {/* VIIRS points */}
          {(layer === 'both' || layer === 'viirs') && viirsPoints.map((p, i) => (
            <CircleMarker
              key={`viirs-${i}`}
              center={[p.lat, p.lon]}
              radius={5}
              pathOptions={{
                color: '#ffee00',
                fillColor: '#ffee00',
                fillOpacity: 0.6,
                weight: 1,
              }}
            >
              <Popup>
                <div style={popupStyle}>
                  <b>VIIRS Night Detection</b><br />
                  Radiance: {p.radiance} nW/cm²/sr<br />
                  Source: NASA VIIRS VBD
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

        {/* Legend */}
        <div style={styles.legend}>
          <div style={styles.legendTitle}>Legend</div>
          {[
            { color: '#ff3b5c', label: 'Trawlers (GFW)' },
            { color: '#ffaa00', label: 'Longlines (GFW)' },
            { color: '#aa44ff', label: 'Squid Jigger (GFW)' },
            { color: '#ffee00', label: 'VIIRS Night Detection' },
          ].map((l, i) => (
            <div key={i} style={styles.legendItem}>
              <span style={{ ...styles.legendDot, background: l.color }}></span>
              <span style={styles.legendLabel}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom section: notebook outputs */}
      <div style={styles.imagesRow}>
        <div style={styles.imgCard}>
          <div style={styles.imgTitle}>GFW + VIIRS Vessel Activity</div>
          <img src="/natuna_vessel_activity.png" alt="Vessel Activity" style={styles.img} />
        </div>
        <div style={styles.imgCard}>
          <div style={styles.imgTitle}>NASA VIIRS Indonesia (Jan-Mar 2026)</div>
          <img src="/viirs_indonesia.png" alt="VIIRS Indonesia" style={styles.img} />
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .leaflet-popup-content-wrapper {
          background: #021428 !important;
          border: 1px solid #0a3855 !important;
          color: #e8f4f8 !important;
        }
        .leaflet-popup-tip {
          background: #021428 !important;
        }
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
    fontSize: 14,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
    marginTop: 4,
  },
  updateBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 20,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: 'var(--accent-success)',
    boxShadow: '0 0 6px var(--accent-success)',
    animation: 'pulse 2s infinite',
    display: 'inline-block',
  },
  updateText: {
    fontSize: 12,
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-secondary)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: 16,
    marginBottom: 28,
  },
  statCard: {
    padding: '20px 16px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    textAlign: 'center',
  },
  statIcon: {
    fontSize: 22,
    marginBottom: 8,
  },
  statValue: {
    fontFamily: 'var(--font-display)',
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
    letterSpacing: 0.5,
  },
  mapWrapper: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
    position: 'relative',
  },
  mapHeader: {
    padding: '14px 20px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mapTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 13,
    color: 'var(--text-secondary)',
    letterSpacing: 0.5,
  },
  layerBtns: {
    display: 'flex',
    gap: 4,
  },
  layerBtn: {
    padding: '5px 12px',
    border: '1px solid var(--border)',
    borderRadius: 6,
    fontSize: 12,
    fontFamily: 'var(--font-ui)',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    letterSpacing: 0.5,
  },
  map: {
    height: 420,
    width: '100%',
  },
  legend: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    background: 'rgba(2, 20, 40, 0.92)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '12px 16px',
    zIndex: 999,
  },
  legendTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    color: 'var(--text-muted)',
    letterSpacing: 1.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 5,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    flexShrink: 0,
  },
  legendLabel: {
    fontSize: 12,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
  },
  imagesRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: 20,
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