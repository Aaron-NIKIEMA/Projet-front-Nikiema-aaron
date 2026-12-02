import type { Auteur } from "./auteur"

export interface Article {
  id: string
  slug: string
  titre: string
  sousTitre?: string
  extrait: string
  contenu: string
  imageUrl: string
  categorie: string
  region: string
  auteur: Auteur
  datePublication: string
  tempsLecture: number
  featured?: boolean
  statut: 'publie' | 'brouillon'
}
