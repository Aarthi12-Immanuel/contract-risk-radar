export function calculateRiskScore(clauses) {
  if (!clauses || clauses.length === 0) return 0
  const total = clauses.reduce((sum, c) => sum + c.severity, 0)
  const avg = total / clauses.length
  return Math.round((avg / 10) * 100)
}