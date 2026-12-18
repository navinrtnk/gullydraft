const leagueDetails = [
  { label: 'Managers', value: 8 },
  { label: 'Squad size', value: 12 },
  { label: 'Starters', value: 8 },
  { label: 'Bench', value: 4 },
]

export default function LeagueFormat() {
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
