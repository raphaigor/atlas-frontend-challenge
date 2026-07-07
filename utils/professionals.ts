import type { Professional, ProfessionalAvailability } from '~/types/professional'

const firstNames = [
  'Ana',
  'Bruno',
  'Carla',
  'Diego',
  'Elisa',
  'Felipe',
  'Gabriela',
  'Henrique',
  'Isabela',
  'Joao',
  'Laura',
  'Marcos',
  'Natalia',
  'Otavio',
  'Paula',
  'Rafael',
  'Sofia',
  'Tiago',
  'Vanessa',
  'Yasmin'
]

const femaleNames = new Set(['Ana', 'Carla', 'Elisa', 'Gabriela', 'Isabela', 'Laura', 'Natalia', 'Paula', 'Sofia', 'Vanessa', 'Yasmin'])

const lastNames = [
  'Almeida',
  'Barbosa',
  'Campos',
  'Duarte',
  'Esteves',
  'Fernandes',
  'Gomes',
  'Lima',
  'Mendes',
  'Nogueira',
  'Oliveira',
  'Pereira',
  'Rocha',
  'Santos',
  'Teixeira',
  'Vieira'
]

const categories = [
  {
    name: 'Casa e reparos',
    professions: ['Eletricista', 'Encanador', 'Pintora residencial', 'Marceneiro', 'Montadora de moveis'],
    services: ['Visita tecnica', 'Manutencao preventiva', 'Instalacao residencial', 'Reparo emergencial'],
    specialties: ['Garantia de 90 dias', 'Atendimento em condominios', 'Orcamento detalhado']
  },
  {
    name: 'Bem-estar',
    professions: ['Personal trainer', 'Massoterapeuta', 'Nutricionista', 'Fisioterapeuta', 'Instrutora de yoga'],
    services: ['Plano individual', 'Sessao presencial', 'Acompanhamento semanal', 'Consultoria online'],
    specialties: ['Primeira avaliacao inclusa', 'Planos mensais', 'Atendimento domiciliar']
  },
  {
    name: 'Eventos',
    professions: ['Fotografa', 'Chef particular', 'Bartender', 'Decoradora', 'DJ'],
    services: ['Pacote essencial', 'Cobertura de evento', 'Planejamento completo', 'Equipe de apoio'],
    specialties: ['Portfolio verificado', 'Contrato digital', 'Briefing criativo']
  },
  {
    name: 'Aulas e tecnologia',
    professions: ['Professora de ingles', 'Desenvolvedor web', 'Designer UX/UI', 'Tecnica de informatica', 'Mentor de carreira'],
    services: ['Aula avulsa', 'Projeto sob demanda', 'Mentoria individual', 'Suporte remoto'],
    specialties: ['Material incluso', 'Entrega documentada', 'Agenda noturna']
  }
]

const locations = [
  ['Sao Paulo', 'Pinheiros'],
  ['Sao Paulo', 'Moema'],
  ['Rio de Janeiro', 'Botafogo'],
  ['Belo Horizonte', 'Savassi'],
  ['Curitiba', 'Batel'],
  ['Porto Alegre', 'Moinhos de Vento'],
  ['Recife', 'Boa Viagem'],
  ['Salvador', 'Rio Vermelho']
]

const availabilities: ProfessionalAvailability[] = ['Hoje', 'Esta semana', 'Agenda flexivel']
const maleProfile = '/images/people.png'
const femaleProfile = '/images/profile2.png'
const galleryImages = ['/images/galery-1.png', '/images/galery-2.png', '/images/galery-3.png']
const highlightedPremiumIds = new Set([74, 163, 177, 516, 544, 647])

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0
})

function pick<T>(items: T[], index: number): T {
  return items[index % items.length] as T
}

export function getProfessionals(): Professional[] {
  return Array.from({ length: 720 }, (_, index) => {
    const group = pick(categories, index)
    const profession = pick(group.professions, index * 3)
    const firstName = pick(firstNames, index * 5)
    const lastName = pick(lastNames, index * 7)
    const [city, neighborhood] = pick(locations, index * 11)
    const name = `${firstName} ${lastName}`
    const price = 70 + ((index * 37) % 430)
    const rating = Number((4.1 + ((index * 13) % 10) / 10).toFixed(1))
    const completedJobs = 18 + ((index * 19) % 280)
    const responseTimeMinutes = 15 + ((index * 17) % 180)
    const distanceKm = Number((0.8 + ((index * 23) % 180) / 10).toFixed(1))
    const services = group.services.map((service, serviceIndex) => `${service} - ${currency.format(price + serviceIndex * 45)}`)
    const id = index + 1
    const isPremium = highlightedPremiumIds.has(id) || (id * 37 + completedJobs * 3) % 17 === 0

    return {
      id,
      name,
      profession,
      category: group.name,
      city,
      neighborhood,
      price,
      rating,
      reviews: 12 + ((index * 29) % 420),
      distanceKm,
      completedJobs,
      responseTimeMinutes,
      availability: pick(availabilities, index),
      isPremium,
      premiumSize: isPremium && (id % 3 === 0 || id % 5 === 0) ? 'wide' : 'standard',
      description: `${name} atua como ${profession.toLowerCase()} em ${city}, com atendimento claro, pontualidade e foco em resolver a necessidade do cliente sem burocracia.`,
      services,
      specialties: group.specialties,
      avatar: femaleNames.has(firstName) ? femaleProfile : maleProfile,
      gallery: galleryImages
    }
  })
}

export const professionalCategories = categories.map((category) => category.name)
