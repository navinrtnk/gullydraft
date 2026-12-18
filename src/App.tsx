import { Navigate, Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout'
import NotFound from './pages/NotFound'
import { routes } from './routes'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/matchup" replace />} />

      <Route element={<AppLayout />}>
        {routes.map(({ path, component }) => (
          <Route key={path} path={path} Component={component} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
