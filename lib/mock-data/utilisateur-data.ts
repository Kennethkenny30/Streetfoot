export interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string
  city: string
  bio: string
  favoriteTeams: string[]
  favoritePlayers: string[]
  badges: Badge[]
  stats: UserStats
}

export interface Badge {
  id: string
  name: string
  icon: string
  description: string
  earnedAt: string
}

export interface UserStats {
  ticketsPurchased: number
  matchesAttended: number
  livesWatched: number
  commentsPosted: number
  totalSpent: number
}

export interface Ticket {
  id: string
  matchId: string
  tournament: string
  homeTeam: string
  awayTeam: string
  date: string
  time: string
  stadium: string
  section: string
  row: string
  seat: string
  price: number
  qrCode: string
  status: "valid" | "used" | "expired"
}

export interface FollowedTournament {
  id: string
  name: string
  logo: string
  startDate: string
  endDate: string
  location: string
  teamsCount: number
  nextMatch?: {
    homeTeam: string
    awayTeam: string
    date: string
    time: string
  }
}

export const mockUserProfile: UserProfile = {
  id: "user-1",
  name: "Kofi Mensah",
  email: "kofi.mensah@email.com",
  avatar: "/placeholder.svg?height=100&width=100",
  city: "Cotonou, Bénin",
  bio: "Passionné de football depuis toujours. Supporter des Écureuils du Bénin 🇧🇯",
  favoriteTeams: ["Les Aigles de Porto-Novo", "FC Tonnerre", "Dragons FC"],
  favoritePlayers: ["Yao Kouassi", "Amara Traoré", "Sekou Diallo"],
  badges: [
    {
      id: "badge-1",
      name: "Fan Fidèle",
      icon: "🏆",
      description: "A assisté à plus de 10 matchs",
      earnedAt: "2024-08-15",
    },
    {
      id: "badge-2",
      name: "Supporter Actif",
      icon: "⭐",
      description: "A posté plus de 50 commentaires",
      earnedAt: "2024-09-20",
    },
    {
      id: "badge-3",
      name: "Early Bird",
      icon: "🎫",
      description: "Premier à acheter des billets",
      earnedAt: "2024-07-10",
    },
  ],
  stats: {
    ticketsPurchased: 15,
    matchesAttended: 12,
    livesWatched: 28,
    commentsPosted: 67,
    totalSpent: 45000,
  },
}

export const mockTickets: Ticket[] = [
  {
    id: "ticket-1",
    matchId: "match-1",
    tournament: "Coupe des Vacances 2024",
    homeTeam: "Les Aigles de Porto-Novo",
    awayTeam: "FC Tonnerre",
    date: "2024-12-28",
    time: "16:00",
    stadium: "Stade de l'Amitié",
    section: "Tribune A",
    row: "12",
    seat: "45",
    price: 2500,
    qrCode: "QR-TICKET-001",
    status: "valid",
  },
  {
    id: "ticket-2",
    matchId: "match-2",
    tournament: "Tournoi de Noël",
    homeTeam: "Dragons FC",
    awayTeam: "Étoiles du Golfe",
    date: "2024-12-25",
    time: "14:30",
    stadium: "Stade Municipal",
    section: "VIP",
    row: "3",
    seat: "18",
    price: 5000,
    qrCode: "QR-TICKET-002",
    status: "used",
  },
  {
    id: "ticket-3",
    matchId: "match-3",
    tournament: "Coupe des Vacances 2024",
    homeTeam: "Requins Atlantique",
    awayTeam: "Lions de Parakou",
    date: "2024-12-30",
    time: "18:00",
    stadium: "Stade de l'Amitié",
    section: "Tribune B",
    row: "8",
    seat: "22",
    price: 2000,
    qrCode: "QR-TICKET-003",
    status: "valid",
  },
]

export const mockFollowedTournaments: FollowedTournament[] = [
  {
    id: "tournament-1",
    name: "Coupe des Vacances 2024",
    logo: "/vibrant-football-tournament.png",
    startDate: "2024-12-20",
    endDate: "2025-01-05",
    location: "Cotonou, Bénin",
    teamsCount: 16,
    nextMatch: {
      homeTeam: "Les Aigles de Porto-Novo",
      awayTeam: "FC Tonnerre",
      date: "2024-12-28",
      time: "16:00",
    },
  },
  {
    id: "tournament-2",
    name: "Tournoi de Noël",
    logo: "/street-football.jpg",
    startDate: "2024-12-24",
    endDate: "2024-12-26",
    location: "Lomé, Togo",
    teamsCount: 8,
    nextMatch: {
      homeTeam: "Étoiles du Golfe",
      awayTeam: "Panthères de Kara",
      date: "2024-12-26",
      time: "15:00",
    },
  },
  {
    id: "tournament-3",
    name: "Champions du Golfe",
    logo: "/football-championship.jpg",
    startDate: "2025-01-10",
    endDate: "2025-01-20",
    location: "Lagos, Nigeria",
    teamsCount: 32,
    nextMatch: {
      homeTeam: "Lagos United",
      awayTeam: "Abuja Stars",
      date: "2025-01-10",
      time: "17:00",
    },
  },
]
