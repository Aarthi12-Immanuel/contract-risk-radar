const scoreColor = (s) => {
  if (s >= 70) return '#dc2626'
  if (s >= 40) return '#ca8a04'
  return '#16a34a'
}

const scoreLabel = (s) => {
  if (s >= 70) return 'High Risk Contract'
  if (s >= 40) return 'Moderate Risk Contract'
  return 'Low Risk Contract'
}

export default function RiskScore({ score, total }) {
  return (
    <div style={{
      background: '#fff', border: '1px solid #e5e7eb',
      borderRadius: '12px', padding: '1.5rem',
      marginTop: '1.5rem', textAlign: 'center'
    }}>
      <p style={{ color: '#666', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
        Overall Risk Score
      </p>
      <div style={{
        fontSize: '3.5rem', fontWeight: '700',
        color: scoreColor(score), lineHeight: 1
      }}>
        {score}
        <span style={{ fontSize: '1.5rem', color: '#999' }}>/100</span>
      </div>
      <p style={{ fontWeight: '500', marginTop: '0.5rem', color: scoreColor(score) }}>
        {scoreLabel(score)}
      </p>
      <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '0.25rem' }}>
        Based on {total} clause{total !== 1 ? 's' : ''} analyzed
      </p>
    </div>
  )
}