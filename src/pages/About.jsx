export default function About() {
  const team = [
    {
      name: 'Reinhart',
      role: 'Full Stack & AI/ML Engineer',
      photo: '/images/reinhart.png',
      skills: ['Machine Learning', 'React.js', 'Python', 'Flask', 'Random Forest'],
    },
    {
      name: 'Husnul',
      role: 'Data Engineer',
      photo: '/images/husnul.png',
      skills: ['Data Processing', 'Satellite Data', 'Python', 'GIS Analysis'],
    },
    {
      name: 'Aditya',
      role: 'UI/UX & Frontend Developer',
      photo: '/images/aditya.png',
      skills: ['UI Design', 'React.js', 'Data Visualization', 'Figma'],
    },
  ]

  const stack = [
    { category: 'AI / ML', items: ['Random Forest', 'Scikit-learn', 'Grok AI (xAI)', 'Python'] },
    { category: 'Satellite Data', items: ['ESA Sentinel-1 SAR', 'NASA VIIRS VBD', 'Global Fishing Watch AIS'] },
    { category: 'Frontend', items: ['React.js', 'Vite', 'Leaflet.js', 'React-Leaflet'] },
    { category: 'Backend', items: ['Python', 'Flask', 'Pandas', 'Rasterio'] },
  ]

  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={styles.heroSection}>
        <div style={styles.tag}>Indonesia Aerospace Hackathon 2026</div>
        <h1 style={styles.title}>About SentinelNusa</h1>
        <p style={styles.desc}>
          SentinelNusa is an AI-powered maritime surveillance platform developed for the
          Indonesia Aerospace Hackathon 2026. The platform leverages satellite data from
          ESA Sentinel-1 SAR, NASA VIIRS, and Global Fishing Watch to detect
          Illegal, Unreported, and Unregulated (IUU) fishing in Indonesian waters —
          protecting Indonesia's maritime sovereignty and the livelihoods of millions
          of Indonesian fishermen.
        </p>
        <div style={styles.focusTags}>
          {[
            'Focus Area 4: National Security',
            'Focus Area 2: Disaster Monitoring',
            'Focus Area 3: Space Economy',
          ].map((t, i) => (
            <span key={i} style={styles.focusTag}>{t}</span>
          ))}
        </div>
      </div>

      {/* Problem */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>The Problem</h2>
        <div style={styles.problemGrid}>
          {[
            { icon: '⬡', value: 'USD 3B+', label: 'Annual loss to IUU fishing in Indonesia' },
            { icon: '⬡', value: '6.3M km²', label: 'Indonesian waters to monitor' },
            { icon: '⬡', value: '90%', label: 'Fishing vessels without AIS transponders' },
            { icon: '⬡', value: '12K+', label: 'Islands in Indonesia\'s archipelago' },
          ].map((p, i) => (
            <div key={i} style={styles.problemCard}>
              <div style={styles.problemIcon}>{p.icon}</div>
              <div style={styles.problemValue}>{p.value}</div>
              <div style={styles.problemLabel}>{p.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Team SONIC</h2>
        <div style={styles.teamGrid}>
          {team.map((member, i) => (
            <div key={i} style={styles.memberCard}>
              <div style={styles.photoWrap}>
                <img
                  src={member.photo}
                  alt={member.name}
                  style={styles.photo}
                  onError={e => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <div style={{ ...styles.photoFallback, display: 'none' }}>
                  {member.name[0]}
                </div>
              </div>
              <h3 style={styles.memberName}>{member.name}</h3>
              <div style={styles.memberRole}>{member.role}</div>
              <div style={styles.skillList}>
                {member.skills.map((s, j) => (
                  <span key={j} style={styles.skillTag}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech stack */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Technology Stack</h2>
        <div style={styles.stackGrid}>
          {stack.map((s, i) => (
            <div key={i} style={styles.stackCard}>
              <div style={styles.stackCategory}>{s.category}</div>
              <div style={styles.stackItems}>
                {s.items.map((item, j) => (
                  <div key={j} style={styles.stackItem}>{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dataset */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Datasets Used</h2>
        <div style={styles.datasetList}>
          {[
            {
              name: 'ESA Sentinel-1 SAR',
              desc: 'Level-1 GRD, IW mode, VV+VH polarization. 1 scene covering Natuna Sea (Apr 2026). Resolution: 10m. Source: Copernicus Data Space.',
              size: '857 MB',
              link: 'https://dataspace.copernicus.eu',
            },
            {
              name: 'NASA VIIRS Boat Detection',
              desc: 'Monthly boat detection via nighttime light imaging. Indonesia region (Jan-Mar 2026). Detects vessels using lights to attract catch.',
              size: '~95 MB',
              link: 'https://eogdata.mines.edu/products/vbd/',
            },
            {
              name: 'Global Fishing Watch AIS',
              desc: 'Fleet-monthly fishing effort dataset v3. 1,080,918 AIS records covering 2024. 1,831 records filtered for Indonesia/Natuna area.',
              size: '128 MB',
              link: 'https://globalfishingwatch.org/data-download/datasets/public-fishing-effort',
            },
          ].map((d, i) => (
            <div key={i} style={styles.datasetCard}>
              <div style={styles.datasetTop}>
                <h3 style={styles.datasetName}>{d.name}</h3>
                <span style={styles.datasetSize}>{d.size}</span>
              </div>
              <p style={styles.datasetDesc}>{d.desc}</p>
              <a href={d.link} target="_blank" rel="noreferrer" style={styles.datasetLink}>
                View Source →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    paddingTop: 64,
    minHeight: '100vh',
    padding: '80px 24px 60px',
    maxWidth: 1280,
    margin: '0 auto',
  },
  heroSection: {
    marginBottom: 64,
    maxWidth: 760,
  },
  tag: {
    display: 'inline-block',
    padding: '4px 12px',
    border: '1px solid var(--border-bright)',
    borderRadius: 20,
    fontSize: 11,
    fontFamily: 'var(--font-mono)',
    color: 'var(--accent-primary)',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 36,
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: 1,
    marginBottom: 20,
  },
  desc: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    lineHeight: 1.9,
    marginBottom: 24,
  },
  focusTags: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  focusTag: {
    padding: '5px 12px',
    background: 'rgba(0, 212, 255, 0.08)',
    border: '1px solid rgba(0, 212, 255, 0.2)',
    borderRadius: 20,
    fontSize: 12,
    color: 'var(--accent-primary)',
    fontFamily: 'var(--font-ui)',
    fontWeight: 600,
  },
  section: {
    marginBottom: 56,
  },
  sectionTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 22,
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: 1,
    marginBottom: 24,
    paddingBottom: 12,
    borderBottom: '1px solid var(--border)',
  },
  problemGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 16,
  },
  problemCard: {
    padding: '24px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    textAlign: 'center',
  },
  problemIcon: {
    fontSize: 24,
    color: 'var(--accent-primary)',
    marginBottom: 8,
  },
  problemValue: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 700,
    color: 'var(--accent-primary)',
    marginBottom: 8,
  },
  problemLabel: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 20,
  },
  memberCard: {
    padding: '28px 24px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    textAlign: 'center',
  },
  photoWrap: {
    width: 100,
    height: 100,
    borderRadius: '50%',
    margin: '0 auto 16px',
    overflow: 'hidden',
    border: '2px solid var(--border-bright)',
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  photoFallback: {
    position: 'absolute',
    inset: 0,
    background: 'var(--bg-secondary)',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-display)',
    fontSize: 32,
    fontWeight: 700,
    color: 'var(--accent-primary)',
  },
  memberName: {
    fontFamily: 'var(--font-display)',
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  memberRole: {
    fontSize: 13,
    color: 'var(--accent-primary)',
    fontFamily: 'var(--font-mono)',
    marginBottom: 14,
    letterSpacing: 0.3,
  },
  skillList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
  },
  skillTag: {
    padding: '3px 8px',
    background: 'rgba(0, 212, 255, 0.08)',
    border: '1px solid var(--border)',
    borderRadius: 4,
    fontSize: 11,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
  },
  stackGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: 16,
  },
  stackCard: {
    padding: '20px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
  },
  stackCategory: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: 'var(--accent-primary)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  stackItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  stackItem: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-ui)',
    padding: '6px 10px',
    background: 'var(--bg-secondary)',
    borderRadius: 6,
    borderLeft: '2px solid var(--border-bright)',
  },
  datasetList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  datasetCard: {
    padding: '20px 24px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
  },
  datasetTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  datasetName: {
    fontFamily: 'var(--font-ui)',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  datasetSize: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--accent-primary)',
    padding: '2px 8px',
    border: '1px solid var(--border)',
    borderRadius: 4,
  },
  datasetDesc: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
    marginBottom: 10,
  },
  datasetLink: {
    fontSize: 12,
    color: 'var(--accent-primary)',
    fontFamily: 'var(--font-mono)',
    textDecoration: 'none',
  },
}