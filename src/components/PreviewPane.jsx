import { usePDF } from '@react-pdf/renderer'
import { useState, useEffect } from 'react'
import DocumentTemplate from './DocumentTemplate'
import { generateDocx } from './DocumentDocx'
import './PreviewPane.css'

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

function useMobile() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 768px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const handler = e => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return isMobile
}

export default function PreviewPane({ values, onBack }) {
  const debouncedValues = useDebounce(values, 500)
  const [instance] = usePDF({ document: <DocumentTemplate values={debouncedValues} /> })
  const isMobile = useMobile()

  async function downloadDocx() {
    const blob = await generateDocx(values)
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Loan_Appraisal_Note.docx'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="preview-page">
      <div className="preview-toolbar">
        <button className="btn-back" onClick={onBack}>← Back to Form</button>
        <span className="preview-title">Document Preview</span>
        {instance.url && (
          <a className="btn-download" href={instance.url} download="Loan_Appraisal_Note.pdf">
            Download PDF
          </a>
        )}
        <button className="btn-download" onClick={downloadDocx}>
          Download DOCX
        </button>
        {instance.loading && <span className="loading-text">Generating PDF…</span>}
      </div>

      <div className="preview-body">
        {instance.loading && (
          <div className="preview-loading">
            <div className="spinner" />
            <p>Generating document…</p>
          </div>
        )}
        {instance.error && (
          <div className="preview-error">Failed to generate PDF: {instance.error}</div>
        )}
        {instance.url && !instance.loading && (
          isMobile ? (
            <div className="mobile-fallback">
              <svg className="mobile-fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
              <p className="mobile-fallback-msg">PDF preview is not available in mobile browsers.</p>
              <p className="mobile-fallback-sub">Use the button below to open or download the document.</p>
              <a className="btn-open-pdf" href={instance.url} target="_blank" rel="noreferrer">
                Open PDF
              </a>
            </div>
          ) : (
            <iframe
              src={instance.url}
              title="Document Preview"
              className="pdf-frame"
            />
          )
        )}
      </div>
    </div>
  )
}