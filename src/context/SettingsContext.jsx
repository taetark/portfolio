import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const SettingsContext = createContext(null)

const read = (k) => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch { /* storage unavailable */ } }
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function initial() {
  const m = read('motion')
  const s = read('size')
  return {
    theme: read('theme') === 'dark' ? 'dark' : 'light',
    motion: m === 'on' || m === 'off' ? m : prefersReduced() ? 'off' : 'on',
    contrast: read('contrast') === 'high',
    font: read('font') === 'readable',
    links: read('links') === 'underline',
    size: s === '2' || s === '3' ? s : '1',
  }
}

export function SettingsProvider({ children }) {
  const [state, setState] = useState(initial)

  // mirror settings onto <html> so the CSS can react to them
  useEffect(() => {
    const r = document.documentElement
    r.setAttribute('data-theme', state.theme)
    r.setAttribute('data-motion', state.motion)
    state.contrast ? r.setAttribute('data-contrast', 'high') : r.removeAttribute('data-contrast')
    state.font ? r.setAttribute('data-font', 'readable') : r.removeAttribute('data-font')
    state.links ? r.setAttribute('data-links', 'underline') : r.removeAttribute('data-links')
    state.size !== '1' ? r.setAttribute('data-size', state.size) : r.removeAttribute('data-size')
  }, [state])

  const isOn = useCallback((k) => (k === 'theme' ? state.theme === 'dark' : k === 'motion' ? state.motion === 'off' : state[k]), [state])

  const toggle = useCallback((k) => {
    setState((s) => {
      const n = { ...s }
      if (k === 'theme') { n.theme = s.theme === 'dark' ? 'light' : 'dark'; write('theme', n.theme) }
      else if (k === 'motion') { n.motion = s.motion === 'on' ? 'off' : 'on'; write('motion', n.motion) }
      else { n[k] = !s[k]; write(k, n[k] ? (k === 'contrast' ? 'high' : k === 'font' ? 'readable' : 'underline') : null) }
      return n
    })
  }, [])

  const setSize = useCallback((v) => { write('size', v === '1' ? null : v); setState((s) => ({ ...s, size: v })) }, [])

  const reset = useCallback(() => {
    ;['theme', 'motion', 'contrast', 'font', 'links', 'size'].forEach((k) => write(k, null))
    setState({ theme: 'light', motion: prefersReduced() ? 'off' : 'on', contrast: false, font: false, links: false, size: '1' })
  }, [])

  return <SettingsContext.Provider value={{ state, isOn, toggle, setSize, reset }}>{children}</SettingsContext.Provider>
}

export const useSettings = () => useContext(SettingsContext)
