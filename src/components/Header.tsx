import { CalendarDays } from 'lucide-react'
import cricketBall from '../assets/cricket-ball.svg'

export default function Header({ title }: { title: string }) {
  return (
    <header className="app-header">
      <div className="brand">
        <img src={cricketBall} alt="" />
        GullyDraft
      </div>
      <h1 aria-live="polite">{title}</h1>
      <p className="season">
        <CalendarDays aria-hidden="true" size={17} />
        IPL 2027 season
      </p>
    </header>
  )
}
