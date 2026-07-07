export type ProfessionalAvailability = 'Hoje' | 'Esta semana' | 'Agenda flexivel'
export type ProfessionalPremiumSize = 'standard' | 'wide'

export interface Professional {
  id: number
  name: string
  profession: string
  category: string
  city: string
  neighborhood: string
  price: number
  rating: number
  reviews: number
  distanceKm: number
  completedJobs: number
  responseTimeMinutes: number
  availability: ProfessionalAvailability
  isPremium: boolean
  premiumSize: ProfessionalPremiumSize
  description: string
  services: string[]
  specialties: string[]
  avatar: string
  gallery: string[]
}
