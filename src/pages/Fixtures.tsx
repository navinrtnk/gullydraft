import PagePreview from '../components/PagePreview'

const preview = {
  title: 'Season schedule',
  description: 'The 2027 IPL fixtures will appear here, grouped by fantasy round.',
}

export default function Fixtures() {
  return <PagePreview {...preview} />
}
