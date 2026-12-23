import { useEffect, useRef, useState } from 'react'
import MoreLink from './MoreLink.jsx'
import { useSettings } from '../context/SettingsContext.jsx'
import { img } from '../lib.js'

// full card used on the Projects page
export default function ProjectCard({ project, index = 0 }) {
  const { state } = useSettings()
  const { slug, title, event, description, date, media } = project
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const isVideo = Boolean(media?.mp4 || media?.webm)
  const playing = state.motion === 'on' && visible

  // only play card videos while they are on screen and motion is allowed
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v || !isVideo) return
    if (playing) {
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    } else {
      v.pause()
    }
  }, [playing, isVideo])

  const renderMedia = () => {
    if (!media) return <div className="ph">{title} image</div>

    // media.ratio (optional) sets the card picture shape, e.g. '16 / 9', to crop white bars off
    const shape = media.ratio ? { aspectRatio: media.ratio } : undefined

    if (isVideo) {
      return (
        <video ref={ref} className="cardimg" style={shape} muted loop playsInline preload="metadata" poster={img(media.poster)} aria-label={media.alt}>
          {media.webm && <source src={img(media.webm)} type="video/webm" />}
          <source src={img(media.mp4)} type="video/mp4" />
        </video>
      )
    }

    const src = media.gif && state.motion === 'on' ? media.gif : media.poster
    return <img ref={ref} className="cardimg" style={shape} src={img(src)} alt={media.alt} />
  }

  return (
    <article style={{ '--i': index }}>
      {renderMedia()}
      <div className="cap">
        <h3>{title}</h3>
        <small>{event}</small>
        <p className="date">{date ? <time dateTime={date.iso}>{date.label}</time> : 'date coming soon'}</p>
        <p>{description}</p>
        <MoreLink to={`/projects/${slug}`} label={`View more about ${title}`} />
      </div>
    </article>
  )
}