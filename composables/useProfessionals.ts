import { getProfessionals, professionalCategories } from '~/utils/professionals'

export function useProfessionals() {
  const professionals = getProfessionals()

  return {
    professionals,
    categories: professionalCategories
  }
}
