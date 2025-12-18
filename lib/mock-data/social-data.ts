export interface Post {
  id: string
  author: {
    id: string
    name: string
    avatar: string
    role: "admin" | "promoteur" | "equipe" | "user"
    verified?: boolean
  }
  content: string
  images?: string[]
  tournament?: {
    id: string
    name: string
  }
  match?: {
    id: string
    homeTeam: string
    awayTeam: string
    score?: string
  }
  hashtags: string[]
  likes: number
  comments: number
  shares: number
  createdAt: string
  isLiked?: boolean
}

export interface Comment {
  id: string
  postId: string
  author: {
    id: string
    name: string
    avatar: string
  }
  content: string
  likes: number
  createdAt: string
  isLiked?: boolean
}

export const mockPosts: Post[] = [
  {
    id: "post-1",
    author: {
      id: "user-1",
      name: "Kofi Mensah",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "user",
    },
    content:
      "Quel match incroyable ! Les Aigles de Porto-Novo ont montré une performance exceptionnelle aujourd'hui. Yao Kouassi est vraiment le meilleur buteur de ce tournoi ! 🔥⚽",
    tournament: {
      id: "tournament-1",
      name: "Coupe des Vacances 2024",
    },
    match: {
      id: "match-1",
      homeTeam: "Les Aigles de Porto-Novo",
      awayTeam: "FC Tonnerre",
      score: "3-1",
    },
    hashtags: ["#CoupeDesVacances", "#AiglesDePortoNovo", "#Football"],
    likes: 45,
    comments: 12,
    shares: 8,
    createdAt: "2024-12-20T16:30:00Z",
    isLiked: false,
  },
  {
    id: "post-2",
    author: {
      id: "promoteur-1",
      name: "Samuel Adebayo",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "promoteur",
      verified: true,
    },
    content:
      "Annonce officielle : Les demi-finales de la Coupe des Vacances 2024 auront lieu ce samedi au Stade de l'Amitié ! Les billets sont maintenant disponibles. Ne manquez pas ce spectacle ! 🏆",
    images: ["/vibrant-football-tournament.png"],
    tournament: {
      id: "tournament-1",
      name: "Coupe des Vacances 2024",
    },
    hashtags: ["#CoupeDesVacances", "#DemiFinales", "#Cotonou"],
    likes: 128,
    comments: 34,
    shares: 56,
    createdAt: "2024-12-19T10:00:00Z",
    isLiked: true,
  },
  {
    id: "post-3",
    author: {
      id: "equipe-1",
      name: "Dragons FC",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "equipe",
      verified: true,
    },
    content:
      "Merci à tous nos supporters pour votre soutien incroyable lors du match d'hier ! Nous sommes qualifiés pour les quarts de finale ! 💪🐉 Rendez-vous mercredi pour le prochain match !",
    images: ["/street-football.jpg"],
    tournament: {
      id: "tournament-2",
      name: "Tournoi de Noël",
    },
    hashtags: ["#DragonsFC", "#QuartsDeFinal", "#TournoiDeNoel"],
    likes: 89,
    comments: 23,
    shares: 15,
    createdAt: "2024-12-18T20:15:00Z",
    isLiked: true,
  },
  {
    id: "post-4",
    author: {
      id: "user-2",
      name: "Amina Traoré",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "user",
    },
    content:
      "Qui d'autre pense que Sekou Diallo mérite le titre de meilleur joueur du tournoi ? Ses performances sont tout simplement exceptionnelles ! 🌟",
    hashtags: ["#SekouDiallo", "#MeilleurJoueur", "#Football"],
    likes: 67,
    comments: 28,
    shares: 5,
    createdAt: "2024-12-18T14:45:00Z",
    isLiked: false,
  },
  {
    id: "post-5",
    author: {
      id: "admin-1",
      name: "Petit Camps Manager",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "admin",
      verified: true,
    },
    content:
      "Nouvelle fonctionnalité : Vous pouvez maintenant regarder les replays de tous les matchs directement depuis votre dashboard ! Revivez les meilleurs moments de vos équipes favorites. 📺⚽",
    hashtags: ["#NouvellesFonctionnalités", "#Replays", "#PetitCampsManager"],
    likes: 203,
    comments: 45,
    shares: 78,
    createdAt: "2024-12-17T09:00:00Z",
    isLiked: true,
  },
]

export const mockComments: Record<string, Comment[]> = {
  "post-1": [
    {
      id: "comment-1",
      postId: "post-1",
      author: {
        id: "user-3",
        name: "Ibrahim Kone",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      content: "Totalement d'accord ! Yao Kouassi est un vrai talent !",
      likes: 8,
      createdAt: "2024-12-20T16:45:00Z",
      isLiked: false,
    },
    {
      id: "comment-2",
      postId: "post-1",
      author: {
        id: "user-4",
        name: "Fatou Diop",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      content: "Le match était incroyable ! J'étais au stade et l'ambiance était électrique ! ⚡",
      likes: 12,
      createdAt: "2024-12-20T17:00:00Z",
      isLiked: true,
    },
  ],
  "post-2": [
    {
      id: "comment-3",
      postId: "post-2",
      author: {
        id: "user-5",
        name: "Olu Adeyemi",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      content: "Billets achetés ! Trop hâte de voir les demi-finales ! 🎫",
      likes: 15,
      createdAt: "2024-12-19T10:30:00Z",
      isLiked: true,
    },
  ],
}
