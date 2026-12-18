import LeagueFormat from '../components/LeagueFormat'
import PagePreview from '../components/PagePreview'

const preview = {
  title: 'Waiting for the draft',
  description: 'Your first opponent will appear here after the draft.',
}

export default function Matchup() {
  return (
    <>
      <PagePreview {...preview} />
      <LeagueFormat />
    </>
  )
}
