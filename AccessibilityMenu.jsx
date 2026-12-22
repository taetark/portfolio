import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../context/SettingsContext.jsx'

const ROWS = [
  ['theme', 'Dark mode'],
  ['motion', 'Reduce motion'],
  ['contrast', 'High contrast'],
  ['font', 'Readable font'],
  ['links', 'Underline links'],
]
const SIZES = [['1', 'A', 'Default text size'], ['2', 'A+', 'Larger text size'], ['3', 'A++', 'Largest text size']]

export default function AccessibilityMenu() {
  const { state, isOn, toggle, setSize, reset } = useSettings()
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const btn = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current.focus() } }
    const onClick = (e) => { if (open && !box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick) }
  }, [open])

  return (
    <div className="a11y" ref={box}>
      <button ref={btn} className="toggle" type="button" aria-expanded={open} aria-controls="a11y-panel" onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2" /><path d="M5 8.5l7 1.5 7-1.5M12 10v5m0 0l-3.5 6M12 15l3.5 6" />
        </svg>
        accessibility <span aria-hidden="true">▾</span>
      </button>
      <div id="a11y-panel" className="a11y-panel" role="group" aria-labelledby="a11y-title" hidden={!open}>
        <h2 id="a11y-title">accessibility settings</h2>
        {ROWS.map(([k, label]) => (
          <button key={k} type="button" className="row" role="switch" aria-checked={isOn(k)} onClick={() => toggle(k)}>
            <span>{label}</span><span className="track" aria-hidden="true" />
          </button>
        ))}
        <div className="sizes" role="group" aria-label="Text size">
          <span>Text size</span>
          <span className="szb">
            {SIZES.map(([v, text, label]) => (
              <button key={v} type="button" aria-pressed={state.size === v} aria-label={label} onClick={() => setSize(v)}>{text}</button>
            ))}
          </span>
        </div>
        <button type="button" className="reset" onClick={reset}>reset all settings</button>
      </div>
    </div>
  )
}
