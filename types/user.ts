export type UserRole = 'lecteur' | 'auteur'

export interface User {
  id: string
  nom: string
  email: string
  password: string
  role: UserRole
  avatarUrl?: string
}
