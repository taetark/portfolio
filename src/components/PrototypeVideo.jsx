import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../context/SettingsContext.jsx'
import { img } from '../lib.js'

// Shows a looping prototype (a GIF file, or a video) that plays automatically:
// - it stays still when "Reduce motion" is on (or their device asks for reduced motion)
// - it pauses when scrolled out of view
export default function PrototypeVideo({ media }) {
  const { state } = useSettings()
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const playing = state.motion === 'on' && visible

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const v = ref.current
    const isVideo = Boolean(media.mp4 || media.webm)
    if (!v || !isVideo) return
    if (playing) {
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    } else {
      v.pause()
    }
  }, [playing, media.mp4, media.webm])

  // Prefer the crisp MP4 video on the detail page if available
  if (media.mp4 || media.webm) {
    return (
      <figure className="proto">
        <video ref={ref} muted loop playsInline preload="metadata" poster={img(media.poster)} aria-label={media.alt}>
          {media.webm && <source src={img(media.webm)} type="video/webm" />}
          <source src={img(media.mp4)} type="video/mp4" />
        </video>
        {media.caption && <figcaption>{media.caption}</figcaption>}
      </figure>
    )
  }

  // Otherwise fall back to GIF mode
  return (
    <figure className="proto">
      <img ref={ref} className="proto-img" src={img(playing ? media.gif : media.poster)} alt={media.alt} />
      {media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  )
}