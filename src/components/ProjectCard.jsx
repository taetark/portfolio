import MoreLink from './MoreLink.jsx'

// full card used on the Projects page
export default function ProjectCard({ project, index = 0 }) {
  const { slug, title, event, description } = project
  return (
    <article style={{ '--i': index }}>
      <div className="ph">{title} image</div>
      <div className="cap">
        <h3>{title}</h3>
        <small>{event}</small>
        <p>{description}</p>
        <MoreLink to={`/projects/${slug}`} label={`View more about ${title}`} />
      </div>
    </article>
  )
}
