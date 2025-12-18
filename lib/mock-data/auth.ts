// Mock authentication data based on test accounts
export interface User {
  id: string
  email: string
  password: string
  role: "ADMIN_SITE" | "PROMOTEUR" | "EQUIPE" | "USER"
  firstName: string
  lastName: string
  avatar?: string
  phone?: string
  city?: string
  country?: string
  status: "active" | "pending" | "suspended"
  createdAt: string
}

export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@gestionScore.com",
    password: "admin123",
    role: "ADMIN_SITE",
    firstName: "Kofi",
    lastName: "Mensah",
    avatar: "/african-man-admin.jpg",
    phone: "+229 97 00 00 01",
    city: "Cotonou",
    country: "Bénin",
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    email: "promoteur@gestionScore.com",
    password: "promoteur123",
    role: "PROMOTEUR",
    firstName: "Amina",
    lastName: "Diallo",
    avatar: "/african-woman-professional.jpg",
    phone: "+228 90 00 00 02",
    city: "Lomé",
    country: "Togo",
    status: "active",
    createdAt: "2024-02-01T00:00:00Z",
  },
  {
    id: "3",
    email: "user@gestionScore.com",
    password: "user123",
    role: "USER",
    firstName: "Chukwudi",
    lastName: "Okafor",
    avatar: "/african-man-casual.jpg",
    phone: "+234 80 00 00 03",
    city: "Lagos",
    country: "Nigeria",
    status: "active",
    createdAt: "2024-03-01T00:00:00Z",
  },
  {
    id: "4",
    email: "equipe@gestionScore.com",
    password: "equipe123",
    role: "EQUIPE",
    firstName: "Yao",
    lastName: "Kouassi",
    avatar: "/african-man-sports.jpg",
    phone: "+229 96 00 00 04",
    city: "Porto-Novo",
    country: "Bénin",
    status: "active",
    createdAt: "2024-04-01T00:00:00Z",
  },
]

export const authenticateUser = (email: string, password: string): User | null => {
  const user = mockUsers.find((u) => u.email === email && u.password === password)
  return user || null
}

export const getUserByEmail = (email: string): User | null => {
  return mockUsers.find((u) => u.email === email) || null
}
