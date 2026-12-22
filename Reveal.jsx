import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Fades content up as it scrolls into view. The CSS only hides it when motion is on,
// so the content is always readable if motion is off or scripts are slow.
export default function Reveal({ as: Tag = 'div', i = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [st, setSt] = useState('init')

  useLayoutEffect(() => {
    const r = ref.current.getBoundingClientRect()
    setSt(r.top < window.innerHeight * 0.92 && r.bottom > 0 ? 'rise' : 'hidden')
  }, [])

  useEffect(() => {
    if (st !== 'hidden') return
    if (!('IntersectionObserver' in window)) { setSt('done'); return }
    let timer
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        setSt('in')
        io.disconnect()
        timer = setTimeout(() => setSt('done'), 1500)
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    io.observe(ref.current)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [st])

  const cls = [className, st === 'rise' ? 'rise' : '', st === 'in' ? 'in' : ''].filter(Boolean).join(' ')
  const hidden = st === 'hidden' || st === 'in' ? { 'data-reveal': '' } : {}
  return (
    <Tag ref={ref} className={cls || undefined} style={{ ...style, '--d': `${Math.min(i, 5) * 90}ms` }} {...hidden} {...rest}>
      {children}
    </Tag>
  )
}
