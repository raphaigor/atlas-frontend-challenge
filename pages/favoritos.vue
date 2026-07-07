<script setup lang="ts">
import type { ProfessionalPremiumSize } from '~/types/professional'

const { professionals } = useProfessionals()
const favorites = useFavoritesStore()

const favoriteProfessionals = computed(() =>
  professionals.filter((professional) => favorites.isFavorite(professional.id))
)

const favoriteCards = computed(() => {
  let desktopColumn = 1

  return favoriteProfessionals.value.map((professional) => {
    const canUseWideLayout =
      professional.isPremium &&
      professional.premiumSize === 'wide' &&
      desktopColumn !== 3
    const layoutSize: ProfessionalPremiumSize = canUseWideLayout
      ? 'wide'
      : 'standard'
    const span = layoutSize === 'wide' ? 2 : 1

    desktopColumn += span
    if (desktopColumn > 3) desktopColumn = 1

    return {
      professional,
      layoutSize
    }
  })
})

useSeoMeta({
  title: 'Favoritos | Atlas Pro',
  description: 'Profissionais favoritos salvos para consulta rápida no Atlas Pro.'
})
</script>

<template>
  <div class="home-page favorites-page">
    <section class="section-heading">
      <p class="eyebrow">{{ favorites.count }} profissionais salvos</p>
      <h1>Favoritos</h1>
      <p>
        Acompanhe os profissionais que voce separou para avaliar com calma antes de entrar em contato.
      </p>
    </section>

    <section
      v-if="favoriteCards.length"
      class="cards-grid"
      aria-label="Lista de profissionais favoritos"
      data-testid="favorites-grid"
    >
      <ProfessionalCard
        v-for="card in favoriteCards"
        :key="card.professional.id"
        :professional="card.professional"
        :layout-size="card.layoutSize"
      />
    </section>

    <section v-else class="empty-state" data-testid="favorites-empty-state">
      <h2>Nenhum favorito salvo</h2>
      <p>Volte ao catalogo e favorite profissionais para montar sua lista.</p>
      <NuxtLink class="primary-action" to="/">Ver catalogo</NuxtLink>
    </section>
  </div>
</template>
