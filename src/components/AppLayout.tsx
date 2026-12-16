import type { ReactNode } from 'react'
import Header from './Header'
import Navigation, { type Page } from './Navigation'

type AppLayoutProps = {
  page: Page
  onNavigate: (page: Page) => void
  children: ReactNode
}

export default function AppLayout({ page, onNavigate, children }: AppLayoutProps) {
  return (
    <div className="app">
      <Header title={page} />
      <Navigation page={page} onNavigate={onNavigate} />
      <main key={page}>{children}</main>
    </div>
  )
}
