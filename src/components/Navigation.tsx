import { Link } from 'react-router'
import { routes } from '../routes'

type NavigationProps = {
  activePath?: string
}

export default function Navigation({ activePath }: NavigationProps) {
  return (
    <nav aria-label="Main">
      {routes.map(({ label, path, icon: Icon }) => (
        <Link
          key={path}
          to={path}
          className="nav-link"
          aria-current={activePath === path ? 'page' : undefined}
        >
          <Icon aria-hidden="true" size={21} />
          {label}
        </Link>
      ))}
    </nav>
  )
}
