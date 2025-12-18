// Mock data for promoteur dashboard
export interface Tournament {
  id: string
  name: string
  type: "4v4" | "5v5"
  status: "draft" | "upcoming" | "ongoing" | "completed"
  startDate: string
  endDate: string
  location: string
  teamsRegistered: number
  teamsMax: number
  revenue: number
  image: string
}

export interface TeamRegistration {
  id: string
  teamName: string
  captain: string
  email: string
  phone: string
  playersCount: number
  status: "pending" | "approved" | "rejected"
  paymentStatus: "pending" | "paid"
  submittedAt: string
  tournament: string
}

export interface Match {
  id: string
  tournament: string
  homeTeam: string
  awayTeam: string
  date: string
  time: string
  stadium: string
  status: "scheduled" | "live" | "completed"
  score?: { home: number; away: number }
}

export const mockTournaments: Tournament[] = [
  {
    id: "1",
    name: "Coupe de Cotonou 2024",
    type: "5v5",
    status: "ongoing",
    startDate: "2024-01-15",
    endDate: "2024-01-28",
    location: "Cotonou, Bénin",
    teamsRegistered: 16,
    teamsMax: 16,
    revenue: 2400000,
    image: "/vibrant-football-tournament.png",
  },
  {
    id: "2",
    name: "Lagos Street Football League",
    type: "4v4",
    status: "upcoming",
    startDate: "2024-02-01",
    endDate: "2024-02-14",
    location: "Lagos, Nigeria",
    teamsRegistered: 12,
    teamsMax: 16,
    revenue: 1800000,
    image: "/street-football.jpg",
  },
  {
    id: "3",
    name: "Tournoi de Lomé",
    type: "5v5",
    status: "completed",
    startDate: "2023-12-10",
    endDate: "2023-12-23",
    location: "Lomé, Togo",
    teamsRegistered: 16,
    teamsMax: 16,
    revenue: 3200000,
    image: "/football-championship.jpg",
  },
]

export const mockRegistrations: TeamRegistration[] = [
  {
    id: "1",
    teamName: "Les Aigles de Porto-Novo",
    captain: "Yao Kouassi",
    email: "yao.kouassi@email.com",
    phone: "+229 96 123 4567",
    playersCount: 8,
    status: "pending",
    paymentStatus: "pending",
    submittedAt: "2024-01-18T10:30:00Z",
    tournament: "Coupe de Cotonou 2024",
  },
  {
    id: "2",
    teamName: "FC Akpakpa",
    captain: "Sekou Traore",
    email: "sekou.traore@email.com",
    phone: "+229 97 234 5678",
    playersCount: 10,
    status: "approved",
    paymentStatus: "paid",
    submittedAt: "2024-01-17T14:20:00Z",
    tournament: "Coupe de Cotonou 2024",
  },
  {
    id: "3",
    teamName: "Étoiles de Cotonou",
    captain: "Amina Diallo",
    email: "amina.diallo@email.com",
    phone: "+229 98 345 6789",
    playersCount: 9,
    status: "approved",
    paymentStatus: "paid",
    submittedAt: "2024-01-16T09:15:00Z",
    tournament: "Coupe de Cotonou 2024",
  },
]

export const mockMatches: Match[] = [
  {
    id: "1",
    tournament: "Coupe de Cotonou 2024",
    homeTeam: "FC Akpakpa",
    awayTeam: "Étoiles de Cotonou",
    date: "2024-01-20",
    time: "15:00",
    stadium: "Stade de l'Amitié",
    status: "scheduled",
  },
  {
    id: "2",
    tournament: "Coupe de Cotonou 2024",
    homeTeam: "Les Panthères",
    awayTeam: "AS Dragons",
    date: "2024-01-20",
    time: "17:00",
    stadium: "Stade de l'Amitié",
    status: "scheduled",
  },
  {
    id: "3",
    tournament: "Coupe de Cotonou 2024",
    homeTeam: "FC Akpakpa",
    awayTeam: "Les Panthères",
    date: "2024-01-19",
    time: "16:00",
    stadium: "Stade de l'Amitié",
    status: "completed",
    score: { home: 3, away: 1 },
  },
]
