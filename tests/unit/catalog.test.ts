import { describe, expect, it } from 'vitest'
import { filterAndSortProfessionals, type ProfessionalFilters } from '../../utils/catalog'
import { getProfessionals } from '../../utils/professionals'

const professionals = getProfessionals()

function makeFilters(overrides: Partial<ProfessionalFilters> = {}): ProfessionalFilters {
  return {
    search: '',
    category: '',
    availability: '',
    sort: 'recommended',
    ...overrides
  }
}

describe('filterAndSortProfessionals', () => {
  it('filtra profissionais por nome', () => {
    const result = filterAndSortProfessionals(professionals, makeFilters({ search: 'Rafael' }))

    expect(result.length).toBeGreaterThan(0)
    expect(result.every((professional) => professional.name.includes('Rafael'))).toBe(true)
  })

  it('filtra profissionais por profissão', () => {
    const result = filterAndSortProfessionals(professionals, makeFilters({ search: 'Mentor de carreira' }))

    expect(result.length).toBeGreaterThan(0)
    expect(result.every((professional) => professional.profession === 'Mentor de carreira')).toBe(true)
  })

  it('combina filtros de categoria e disponibilidade', () => {
    const result = filterAndSortProfessionals(
      professionals,
      makeFilters({ category: 'Aulas e tecnologia', availability: 'Hoje' })
    )

    expect(result.length).toBeGreaterThan(0)
    expect(result.every((professional) => professional.category === 'Aulas e tecnologia')).toBe(true)
    expect(result.every((professional) => professional.availability === 'Hoje')).toBe(true)
  })

  it('ordena pelo menor preço', () => {
    const result = filterAndSortProfessionals(professionals, makeFilters({ sort: 'price-asc' }))

    expect(result).toEqual([...result].sort((a, b) => a.price - b.price))
  })

  it('ordena pela maior avaliação e usa avaliações como critério de desempate', () => {
    const result = filterAndSortProfessionals(professionals, makeFilters({ sort: 'rating-desc' }))

    expect(result).toEqual([...result].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews))
  })

  it('retorna uma lista vazia quando nenhum profissional corresponde à busca', () => {
    const result = filterAndSortProfessionals(professionals, makeFilters({ search: 'profissao inexistente xyz' }))

    expect(result).toEqual([])
  })
})
