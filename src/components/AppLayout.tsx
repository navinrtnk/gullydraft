import { matchPath, Outlet, useLocation } from 'react-router'
import { routes } from '../routes'
import Header from './Header'
import Navigation from './Navigation'

export default function AppLayout() {
  const { pathname } = useLocation()
  const route = routes.find(({ path }) => matchPath(path, pathname))
  return (
    <div className="app">
      <Header title={route?.label ?? '404'} />
      <Navigation activePath={route?.path} />
      <main key={pathname}><Outlet /></main>
    </div>
  )
}
