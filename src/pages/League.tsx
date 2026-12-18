import LeagueFormat from '../components/LeagueFormat'
import PagePreview from '../components/PagePreview'

const preview = {
  title: 'League standings',
  description: 'Once play begins, you\'ll see how all eight managers stack up.',
}

export default function League() {
  return (
    <>
      <PagePreview {...preview} />
      <LeagueFormat />
    </>
  )
}
