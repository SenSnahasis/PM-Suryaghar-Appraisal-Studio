import { useCallback, useEffect, useRef, useState } from 'react'
import { FORM_SECTIONS } from '../config/fields'
import './Form.css'

export default function Form({ values, onChange, onGenerate, onClear }) {
  const handle = useCallback((id, val) => onChange(prev => ({ ...prev, [id]: val })), [onChange])
  const [activeSection, setActiveSection] = useState(0)
  const sectionRefs = useRef([])

  useEffect(() => {
    const observers = sectionRefs.current.map((el, i) => {
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(i) },
        { rootMargin: '-30% 0px -60% 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  function scrollTo(i) {
    sectionRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="form-page">
      <div className="form-header">
        <h1>PM Suryaghar Appraisal Studio</h1>
        <p>Baroda PM Suryaghar Yojana — Loan Appraisal Note Generator</p>
      </div>

      <div className="form-layout">
        {/* Sidebar */}
        <nav className="form-nav">
          <p className="form-nav-label">Sections</p>
          {FORM_SECTIONS.map((section, i) => (
            <button
              key={section.title}
              className={`form-nav-item ${activeSection === i ? 'active' : ''}`}
              onClick={() => scrollTo(i)}
            >
              {section.title}
            </button>
          ))}
        </nav>

        {/* Form body */}
        <div className="form-body">
          {FORM_SECTIONS.map((section, i) => (
            <div
              className="form-section"
              key={section.title}
              ref={el => sectionRefs.current[i] = el}
              id={`section-${i}`}
            >
              <h2>{section.title}</h2>
              <div className="fields-grid">
                {section.fields.map(f => (
                  <div className={`field-wrap ${f.full ? 'full' : ''}`} key={f.id}>
                    <label htmlFor={f.id}>{f.label}</label>

                    {f.type === 'select' ? (
                      <select
                        id={f.id}
                        value={values[f.id]}
                        onChange={e => handle(f.id, e.target.value)}
                      >
                        {f.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    ) : f.type === 'textarea' ? (
                      <textarea
                        id={f.id}
                        value={values[f.id]}
                        placeholder={f.placeholder}
                        onChange={e => handle(f.id, e.target.value)}
                        rows={2}
                      />
                    ) : (
                      <input
                        id={f.id}
                        type={f.type === 'number' ? 'number' : 'text'}
                        value={values[f.id]}
                        placeholder={f.placeholder}
                        onChange={e => handle(f.id, e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-footer">
        <button className="btn-clear" onClick={onClear}>Clear Draft</button>
        <button className="btn-generate" onClick={onGenerate}>Generate Document</button>
      </div>
    </div>
  )
}
