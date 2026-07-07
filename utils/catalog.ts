import type { Professional } from '~/types/professional'

export type ProfessionalSortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating-desc' | 'distance-asc'

export interface ProfessionalFilters {
  search: string
  category: string
  availability: string
  sort: ProfessionalSortOption
}

export function filterAndSortProfessionals(professionals: Professional[], filters: ProfessionalFilters): Professional[] {
  const normalizedSearch = filters.search.trim().toLocaleLowerCase('pt-BR')

  const results = professionals.filter((professional) => {
    const matchesSearch =
      !normalizedSearch ||
      professional.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch) ||
      professional.profession.toLocaleLowerCase('pt-BR').includes(normalizedSearch)
    const matchesCategory = !filters.category || professional.category === filters.category
    const matchesAvailability = !filters.availability || professional.availability === filters.availability

    return matchesSearch && matchesCategory && matchesAvailability
  })

  return [...results].sort((a, b) => {
    if (filters.sort === 'price-asc') return a.price - b.price
    if (filters.sort === 'price-desc') return b.price - a.price
    if (filters.sort === 'rating-desc') return b.rating - a.rating || b.reviews - a.reviews
    if (filters.sort === 'distance-asc') return a.distanceKm - b.distanceKm
    return b.rating * 100 + b.completedJobs - (a.rating * 100 + a.completedJobs)
  })
}
