import { CalendarDays, Shirt, Swords, Trophy, UsersRound } from 'lucide-react'
import Fixtures from './pages/Fixtures'
import League from './pages/League'
import Matchup from './pages/Matchup'
import MyTeam from './pages/MyTeam'
import Players from './pages/Players'

export const routes = [
  { label: 'Matchup', path: '/matchup', icon: Swords, component: Matchup },
  { label: 'My Team', path: '/my-team', icon: Shirt, component: MyTeam },
  { label: 'Players', path: '/players', icon: UsersRound, component: Players },
  { label: 'Fixtures', path: '/fixtures', icon: CalendarDays, component: Fixtures },
  { label: 'League', path: '/league', icon: Trophy, component: League },
] as const
