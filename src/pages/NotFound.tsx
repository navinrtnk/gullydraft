import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="preview">
      <p className="status">404</p>
      <h2>Page not found</h2>
      <p>
        <Link to="/matchup" replace className="underline">
          Back to Matchup
        </Link>
      </p>
    </section>
  )
}
