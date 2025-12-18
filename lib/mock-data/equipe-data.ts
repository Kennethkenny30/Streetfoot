// Mock data for équipe (team) dashboard
export interface TeamInfo {
  id: string
  name: string
  logo: string
  captain: string
  players: number
  founded: string
  wins: number
  losses: number
  draws: number
}

export interface TeamMatch {
  id: string
  tournament: string
  opponent: string
  date: string
  time: string
  stadium: string
  status: "upcoming" | "live" | "completed"
  score?: { us: number; them: number }
  result?: "win" | "loss" | "draw"
}

export interface TournamentRegistration {
  id: string
  tournamentName: string
  organizer: string
  startDate: string
  endDate: string
  location: string
  type: "4v4" | "5v5"
  registrationFee: number
  status: "open" | "closed" | "full"
  registered: boolean
}

export interface TeamPlayer {
  id: string
  name: string
  position: string
  number: number
  goals: number
  assists: number
  yellowCards: number
  redCards: number
  avatar: string
}

export const mockTeamInfo: TeamInfo = {
  id: "1",
  name: "FC Akpakpa",
  logo: "/placeholder.svg?key=team-logo",
  captain: "Sekou Traore",
  players: 12,
  founded: "2022",
  wins: 18,
  losses: 5,
  draws: 3,
}

export const mockTeamMatches: TeamMatch[] = [
  {
    id: "1",
    tournament: "Coupe de Cotonou 2024",
    opponent: "Étoiles de Cotonou",
    date: "2024-01-22",
    time: "15:00",
    stadium: "Stade de l'Amitié",
    status: "upcoming",
  },
  {
    id: "2",
    tournament: "Coupe de Cotonou 2024",
    opponent: "Les Panthères",
    date: "2024-01-19",
    time: "16:00",
    stadium: "Stade de l'Amitié",
    status: "completed",
    score: { us: 3, them: 1 },
    result: "win",
  },
  {
    id: "3",
    tournament: "Coupe de Cotonou 2024",
    opponent: "AS Dragons",
    date: "2024-01-17",
    time: "14:00",
    stadium: "Stade Municipal",
    status: "completed",
    score: { us: 2, them: 2 },
    result: "draw",
  },
]

export const mockAvailableTournaments: TournamentRegistration[] = [
  {
    id: "1",
    tournamentName: "Lagos Street Football League",
    organizer: "Kwame Adebayo",
    startDate: "2024-02-01",
    endDate: "2024-02-14",
    location: "Lagos, Nigeria",
    type: "4v4",
    registrationFee: 150000,
    status: "open",
    registered: false,
  },
  {
    id: "2",
    tournamentName: "Tournoi de Lomé",
    organizer: "Amina Diallo",
    startDate: "2024-02-10",
    endDate: "2024-02-23",
    location: "Lomé, Togo",
    type: "5v5",
    registrationFee: 200000,
    status: "open",
    registered: false,
  },
  {
    id: "3",
    tournamentName: "Coupe de Cotonou 2024",
    organizer: "Yao Kouassi",
    startDate: "2024-01-15",
    endDate: "2024-01-28",
    location: "Cotonou, Bénin",
    type: "5v5",
    registrationFee: 150000,
    status: "full",
    registered: true,
  },
]

export const mockTeamPlayers: TeamPlayer[] = [
  {
    id: "1",
    name: "Sekou Traore",
    position: "Attaquant",
    number: 10,
    goals: 12,
    assists: 5,
    yellowCards: 2,
    redCards: 0,
    avatar: "/placeholder.svg?key=player1",
  },
  {
    id: "2",
    name: "Ibrahim Kone",
    position: "Milieu",
    number: 8,
    goals: 6,
    assists: 8,
    yellowCards: 3,
    redCards: 0,
    avatar: "/placeholder.svg?key=player2",
  },
  {
    id: "3",
    name: "Mamadou Diarra",
    position: "Défenseur",
    number: 4,
    goals: 2,
    assists: 1,
    yellowCards: 4,
    redCards: 1,
    avatar: "/placeholder.svg?key=player3",
  },
  {
    id: "4",
    name: "Ousmane Bah",
    position: "Gardien",
    number: 1,
    goals: 0,
    assists: 0,
    yellowCards: 1,
    redCards: 0,
    avatar: "/placeholder.svg?key=player4",
  },
]
