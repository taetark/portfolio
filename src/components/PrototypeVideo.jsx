import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../context/SettingsContext.jsx'
import { img } from '../lib.js'

// Shows a looping prototype (a GIF file, or a video) that never starts moving against someone's wishes:
// - it stays still when "Reduce motion" is on (or their device asks for reduced motion)
// - it pauses when scrolled out of view
// - anyone can press the button to pause or play it
export default function PrototypeVideo({ media }) {
  const { state } = useSettings()
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const [choice, setChoice] = useState(null) // null = follow settings, 'play' or 'pause' = person pressed the button
  const playing = choice ? choice === 'play' : state.motion === 'on' && visible

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v || media.gif) return
    if (playing) { const p = v.play(); if (p && p.catch) p.catch(() => {}) } else { v.pause() }
  }, [playing])

  const button = (
    <button type="button" className="proto-btn" onClick={() => setChoice(playing ? 'pause' : 'play')}>
      <span aria-hidden="true">{playing ? '⏸' : '▶'}</span> {playing ? 'pause animation' : 'play animation'}
    </button>
  )

  // GIF mode: show the GIF while playing, swap to the still frame when paused
  if (media.gif) {
    return (
      <figure className="proto">
        <img ref={ref} className="proto-img" src={img(playing ? media.gif : media.poster)} alt={media.alt} />
        {button}
        {media.caption && <figcaption>{media.caption}</figcaption>}
      </figure>
    )
  }

  return (
    <figure className="proto">
      <video ref={ref} muted loop playsInline preload="metadata" poster={img(media.poster)} aria-label={media.alt}>
        {media.webm && <source src={img(media.webm)} type="video/webm" />}
        <source src={img(media.mp4)} type="video/mp4" />
      </video>
      <button type="button" className="proto-btn" onClick={() => setChoice(playing ? 'pause' : 'play')}>
        <span aria-hidden="true">{playing ? '⏸' : '▶'}</span> {playing ? 'pause video' : 'play video'}
      </button>
      {media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  )
}
