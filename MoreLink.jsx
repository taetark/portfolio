import { Link } from 'react-router-dom'

// the "view more" pill button used on every project
export default function MoreLink({ to, label, children = 'view more', arrow = '→', arrowFirst = false }) {
  const a = <span className="arr" aria-hidden="true">{arrow}</span>
  return (
    <Link className="more" to={to} aria-label={label}>
      {arrowFirst && a}{children}{!arrowFirst && <> {a}</>}
    </Link>
  )
}
