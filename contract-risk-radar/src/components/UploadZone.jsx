import { useState } from 'react'

export default function UploadZone({ onUpload }) {
  const [dragging, setDragging] = useState(false)

  const handleFile = (file) => {
    if (file && file.type === 'application/pdf') {
      onUpload(file)
    } else {
      alert('Please upload a PDF file')
    }
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]) }}
      style={{
        border: `2px dashed ${dragging ? '#4f46e5' : '#ccc'}`,
        borderRadius: '12px',
        padding: '3rem',
        textAlign: 'center',
        background: dragging ? '#eef2ff' : '#fff',
        cursor: 'pointer',
        transition: 'all 0.2s'
      }}
      onClick={() => document.getElementById('fileInput').click()}
    >
      <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📄</div>
      <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>
        Drop your contract PDF here
      </p>
      <p style={{ color: '#888', fontSize: '0.875rem' }}>
        or click to browse — NDA, Employment, Vendor contracts
      </p>
      <input
        id="fileInput"
        type="file"
        accept=".pdf"
        style={{ display: 'none' }}
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  )
}