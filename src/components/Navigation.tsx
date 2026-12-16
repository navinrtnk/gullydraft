import { CalendarDays, Shirt, Swords, Trophy, UsersRound } from 'lucide-react'

const pages = [
  { label: 'Matchup', icon: Swords },
  { label: 'My Team', icon: Shirt },
  { label: 'Players', icon: UsersRound },
  { label: 'Fixtures', icon: CalendarDays },
  { label: 'League', icon: Trophy },
] as const

export type Page = (typeof pages)[number]['label']

type NavigationProps = {
  page: Page
  onNavigate: (page: Page) => void
}

export default function Navigation({ page, onNavigate }: NavigationProps) {
  return (
    <nav aria-label="Main">
      {pages.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          className="nav-link"
          aria-current={page === label ? 'page' : undefined}
          onClick={() => onNavigate(label)}
        >
          <Icon aria-hidden="true" size={21} />
          {label}
        </button>
      ))}
    </nav>
  )
}
