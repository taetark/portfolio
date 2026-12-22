import MoreLink from './MoreLink.jsx'
import { img } from '../lib.js'

// full card used on the Projects page
export default function ProjectCard({ project, index = 0 }) {
  const { slug, title, event, description, date, media } = project
  return (
    <article style={{ '--i': index }}>
      {media ? <img className="cardimg" src={img(media.poster)} alt={media.alt} /> : <div className="ph">{title} image</div>}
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
