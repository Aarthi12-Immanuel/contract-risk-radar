import { GoogleGenerativeAI } from '@google/generative-ai'

//const API_KEY = 'AIzaSyARNIwNZF8qWlbd1V_jczS3ConluPaUXoc'
const API_KEY = import.meta.env.VITE_GEMINI_KEY
export async function analyzeContract(contractText) {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

    const prompt = `You are a legal analyst. Analyze the contract below and return ONLY a valid JSON array. No extra text, no markdown, no code blocks, just the raw JSON array starting with [ and ending with ].

Each object must have exactly these fields:
- clause: the exact clause text (max 200 chars)
- riskType: one of "Liability", "IP Ownership", "Non-Compete", "Penalty", "Termination", "Payment", "Confidentiality", "Other"
- severity: a number from 1 to 10
- explanation: plain English explanation (max 100 words)
- rewrite: a safer alternative clause (max 100 words)

Only include clauses with severity 3 or above. Return between 3 and 8 clauses.

CONTRACT:
${contractText.slice(0, 10000)}`

    const result = await model.generateContent(prompt)
    const text = result.response.text()
    console.log('Raw response:', text)

    const cleaned = text
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim()

    return JSON.parse(cleaned)

  } catch (err) {
    console.error('analyzeContract error:', err)
    throw err
  }
}