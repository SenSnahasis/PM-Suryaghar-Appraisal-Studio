import { useState, useEffect } from 'react'
import Form from './components/Form'
import PreviewPane from './components/PreviewPane'
import { INITIAL_VALUES } from './config/fields'

const STORAGE_KEY = 'loan-form-draft'

function App() {
  const [values, setValues] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...INITIAL_VALUES, ...JSON.parse(saved) } : INITIAL_VALUES
    } catch {
      return INITIAL_VALUES
    }
  })
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values))
  }, [values])

  function clearDraft() {
    localStorage.removeItem(STORAGE_KEY)
    setValues(INITIAL_VALUES)
  }

  return showPreview ? (
    <PreviewPane values={values} onBack={() => setShowPreview(false)} />
  ) : (
    <Form values={values} onChange={setValues} onGenerate={() => setShowPreview(true)} onClear={clearDraft} />
  )
}

export default App