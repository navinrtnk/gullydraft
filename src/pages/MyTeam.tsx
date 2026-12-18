import PagePreview from '../components/PagePreview'

const preview = {
  title: 'Your squad',
  description: 'Once you draft your players, you can pick your starting eight here.',
}

export default function MyTeam() {
  return <PagePreview {...preview} />
}
