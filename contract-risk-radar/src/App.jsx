import { useState } from 'react'
import UploadZone from './components/UploadZone'
import ClauseCard from './components/ClauseCard'
import RiskScore from './components/RiskScore'
import ReportDownload from './components/ReportDownload'
import { extractTextFromPDF } from './utils/pdfExtract.js'
import { analyzeContract } from './utils/geminiApi'
import { calculateRiskScore } from './utils/riskScore'
import './App.css'

function App() {
  const [clauses, setClauses] = useState([])
  const [score, setScore] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleFileUpload = async (file) => {
    setLoading(true)
    setError(null)
    setClauses([])
    setScore(null)
    try {
      const text = await extractTextFromPDF(file)
      const result = await analyzeContract(text)
      const riskScore = calculateRiskScore(result)
      setClauses(result)
      setScore(riskScore)
    } catch (err) {
      setError('Something went wrong. Please try again.')
      console.error(err)
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: '600', marginBottom: '0.5rem' }}>
        Contract Risk Radar
      </h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Upload any contract PDF — AI highlights risky clauses instantly
      </p>

      <UploadZone onUpload={handleFileUpload} />

      {loading && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
          Analyzing your contract...
        </div>
      )}

      {error && (
        <div style={{ background: '#fee', padding: '1rem', borderRadius: '8px',
          color: '#c00', marginTop: '1rem' }}>
          {error}
        </div>
      )}

      {score !== null && <RiskScore score={score} total={clauses.length} />}

      {clauses.length > 0 && (
        <>
          <ReportDownload clauses={clauses} score={score} />
          <div style={{ marginTop: '1.5rem' }}>
            {clauses.map((clause, i) => (
              <ClauseCard key={i} clause={clause} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default App