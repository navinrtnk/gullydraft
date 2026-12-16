import { useState } from 'react'
import AppLayout from './components/AppLayout'
import type { Page } from './components/Navigation'

const previews = {
  Matchup: {
    title: 'Waiting for the draft',
    description: 'Your first opponent will appear here after the draft.',
  },
  'My Team': {
    title: 'Your squad',
    description: 'Once you draft your players, you can pick your starting eight here.',
  },
  Players: {
    title: 'Player pool',
    description: 'This is where you’ll compare players and see who’s available.',
  },
  Fixtures: {
    title: 'Season schedule',
    description: 'The 2027 IPL fixtures will appear here, grouped by fantasy round.',
  },
  League: {
    title: 'League standings',
    description: 'Once play begins, you’ll see how all eight managers stack up.',
  },
}

const leagueDetails = [
  { label: 'Managers', value: 8 },
  { label: 'Squad size', value: 12 },
  { label: 'Starters', value: 8 },
  { label: 'Bench', value: 4 },
]

function LeagueFormat() {
  return (
    <section className="format">
      <h2>League format</h2>
      <dl className="league-details">
        {leagueDetails.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>('Matchup')
  const preview = previews[page]

  return (
    <AppLayout page={page} onNavigate={setPage}>
      <section className="preview">
        <p className="status">Preseason</p>
        <h2>{preview.title}</h2>
        <p>{preview.description}</p>
      </section>

      {(page === 'Matchup' || page === 'League') && <LeagueFormat />}
    </AppLayout>
  )
}
