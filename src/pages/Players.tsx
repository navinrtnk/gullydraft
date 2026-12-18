import PagePreview from '../components/PagePreview'

const preview = {
  title: 'Player pool',
  description: 'This is where you\'ll compare players and see who\'s available.',
}

export default function Players() {
  return <PagePreview {...preview} />
}
