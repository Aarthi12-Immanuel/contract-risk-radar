import { useState } from 'react'

const severityColor = (s) => {
  if (s >= 8) return { bg: '#fee2e2', border: '#fca5a5', badge: '#dc2626' }
  if (s >= 4) return { bg: '#fef9c3', border: '#fde047', badge: '#ca8a04' }
  return { bg: '#dcfce7', border: '#86efac', badge: '#16a34a' }
}

const severityLabel = (s) => {
  if (s >= 8) return 'High Risk'
  if (s >= 4) return 'Medium Risk'
  return 'Low Risk'
}

export default function ClauseCard({ clause }) {
  const [showRewrite, setShowRewrite] = useState(false)
  const colors = severityColor(clause.severity)

  return (
    <div style={{
      background: colors.bg,
      border: `1px solid ${colors.border}`,
      borderRadius: '10px',
      padding: '1.25rem',
      marginBottom: '1rem'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <span style={{
          background: colors.badge, color: '#fff',
          padding: '2px 10px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: '600'
        }}>
          {severityLabel(clause.severity)} · {clause.severity}/10
        </span>
        <span style={{
          background: '#e0e7ff', color: '#3730a3',
          padding: '2px 10px', borderRadius: '99px', fontSize: '0.75rem'
        }}>
          {clause.riskType}
        </span>
      </div>

      <p style={{ fontWeight: '500', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
        {clause.clause}
      </p>

      <p style={{ color: '#444', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
        {clause.explanation}
      </p>

      <button
        onClick={() => setShowRewrite(!showRewrite)}
        style={{
          background: 'none', border: '1px solid #999',
          borderRadius: '6px', padding: '4px 12px',
          cursor: 'pointer', fontSize: '0.8rem', color: '#444'
        }}
      >
        {showRewrite ? 'Hide' : 'Show safer rewrite'}
      </button>

      {showRewrite && (
        <div style={{
          marginTop: '0.75rem', background: '#fff',
          border: '1px solid #ccc', borderRadius: '8px', padding: '0.75rem',
          fontSize: '0.875rem', color: '#166534'
        }}>
          <strong>Suggested rewrite:</strong><br />{clause.rewrite}
        </div>
      )}
    </div>
  )
}