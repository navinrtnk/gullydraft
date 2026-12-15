import cricketBall from './assets/cricket-ball.svg'

const leagueDetails = [
  { label: 'Managers', value: 8 },
  { label: 'Squad size', value: 12 },
  { label: 'Starters', value: 8 },
  { label: 'Bench', value: 4 },
]

export default function App() {
  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="season">2027 season</p>
          <h1>IPL Fantasy</h1>
          <p className="tagline">Draft a squad and play head to head with friends.</p>
        </div>
        <img src={cricketBall} alt="" />
      </header>

      <dl className="league-details">
        {leagueDetails.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </main>
  )
}
