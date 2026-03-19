export default function ReportDownload({ clauses, score }) {
  const download = () => {
    const lines = [
      'CONTRACT RISK RADAR — ANALYSIS REPORT',
      '=====================================',
      `Overall Risk Score: ${score}/100`,
      `Total Clauses Analyzed: ${clauses.length}`,
      '',
      ...clauses.map((c, i) => [
        `${i + 1}. ${c.riskType} — Severity ${c.severity}/10`,
        `Clause: ${c.clause}`,
        `Risk: ${c.explanation}`,
        `Safer version: ${c.rewrite}`,
        ''
      ].join('\n'))
    ].join('\n')

    const blob = new Blob([lines], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'contract-risk-report.txt'
    a.click()
  }

  return (
    <button
      onClick={download}
      style={{
        marginTop: '1rem', background: '#4f46e5', color: '#fff',
        border: 'none', borderRadius: '8px', padding: '0.6rem 1.5rem',
        cursor: 'pointer', fontWeight: '500', fontSize: '0.9rem'
      }}
    >
      Download Report
    </button>
  )
}

