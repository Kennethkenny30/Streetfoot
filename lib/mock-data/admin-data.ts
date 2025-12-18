// Mock data for admin dashboard
export interface DashboardStats {
  totalUsers: number
  activeUsers: number
  totalTournaments: number
  activeTournaments: number
  totalRevenue: number
  monthlyRevenue: number
  growthRate: number
  pendingApprovals: number
}

export interface PendingPromoter {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  city: string
  country: string
  requestedAt: string
  documents: {
    idCard: string
    businessLicense?: string
  }
  status: "pending" | "approved" | "rejected"
}

export interface SystemUser {
  id: string
  firstName: string
  lastName: string
  email: string
  role: "ADMIN_SITE" | "PROMOTEUR" | "EQUIPE" | "USER"
  status: "active" | "pending" | "suspended"
  createdAt: string
  lastLogin: string
  city: string
  country: string
}

export const mockDashboardStats: DashboardStats = {
  totalUsers: 1247,
  activeUsers: 892,
  totalTournaments: 156,
  activeTournaments: 23,
  totalRevenue: 45678900,
  monthlyRevenue: 8234500,
  growthRate: 23.5,
  pendingApprovals: 12,
}

export const mockPendingPromoters: PendingPromoter[] = [
  {
    id: "1",
    firstName: "Kwame",
    lastName: "Adebayo",
    email: "kwame.adebayo@email.com",
    phone: "+234 80 123 4567",
    city: "Lagos",
    country: "Nigeria",
    requestedAt: "2024-01-15T10:30:00Z",
    documents: {
      idCard: "/documents/id-1.pdf",
      businessLicense: "/documents/license-1.pdf",
    },
    status: "pending",
  },
  {
    id: "2",
    firstName: "Fatou",
    lastName: "Sow",
    email: "fatou.sow@email.com",
    phone: "+221 77 234 5678",
    city: "Dakar",
    country: "Sénégal",
    requestedAt: "2024-01-14T14:20:00Z",
    documents: {
      idCard: "/documents/id-2.pdf",
    },
    status: "pending",
  },
  {
    id: "3",
    firstName: "Sekou",
    lastName: "Traore",
    email: "sekou.traore@email.com",
    phone: "+229 97 345 6789",
    city: "Cotonou",
    country: "Bénin",
    requestedAt: "2024-01-13T09:15:00Z",
    documents: {
      idCard: "/documents/id-3.pdf",
      businessLicense: "/documents/license-3.pdf",
    },
    status: "pending",
  },
]

export const mockSystemUsers: SystemUser[] = [
  {
    id: "1",
    firstName: "Kofi",
    lastName: "Mensah",
    email: "admin@gestionScore.com",
    role: "ADMIN_SITE",
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    lastLogin: "2024-01-20T08:30:00Z",
    city: "Cotonou",
    country: "Bénin",
  },
  {
    id: "2",
    firstName: "Amina",
    lastName: "Diallo",
    email: "promoteur@gestionScore.com",
    role: "PROMOTEUR",
    status: "active",
    createdAt: "2024-02-01T00:00:00Z",
    lastLogin: "2024-01-19T15:45:00Z",
    city: "Lomé",
    country: "Togo",
  },
  {
    id: "3",
    firstName: "Chukwudi",
    lastName: "Okafor",
    email: "user@gestionScore.com",
    role: "USER",
    status: "active",
    createdAt: "2024-03-01T00:00:00Z",
    lastLogin: "2024-01-20T12:00:00Z",
    city: "Lagos",
    country: "Nigeria",
  },
  {
    id: "4",
    firstName: "Yao",
    lastName: "Kouassi",
    email: "equipe@gestionScore.com",
    role: "EQUIPE",
    status: "active",
    createdAt: "2024-04-01T00:00:00Z",
    lastLogin: "2024-01-18T10:20:00Z",
    city: "Porto-Novo",
    country: "Bénin",
  },
  {
    id: "5",
    firstName: "Aisha",
    lastName: "Bello",
    email: "aisha.bello@email.com",
    role: "USER",
    status: "suspended",
    createdAt: "2024-05-15T00:00:00Z",
    lastLogin: "2024-01-10T16:30:00Z",
    city: "Abuja",
    country: "Nigeria",
  },
]

export const mockRevenueData = [
  { month: "Jan", revenue: 6500000 },
  { month: "Fév", revenue: 7200000 },
  { month: "Mar", revenue: 6800000 },
  { month: "Avr", revenue: 7500000 },
  { month: "Mai", revenue: 8100000 },
  { month: "Juin", revenue: 8234500 },
]

export const mockUserGrowthData = [
  { month: "Jan", users: 850 },
  { month: "Fév", users: 920 },
  { month: "Mar", users: 1050 },
  { month: "Avr", users: 1150 },
  { month: "Mai", users: 1200 },
  { month: "Juin", users: 1247 },
]
