<script setup lang="ts">
import type { Professional, ProfessionalPremiumSize } from '~/types/professional'

const props = defineProps<{
  professional: Professional
  layoutSize?: ProfessionalPremiumSize
}>()

const formattedPrice = computed(() =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  }).format(props.professional.price)
)

const premiumLayoutSize = computed(() => props.layoutSize ?? props.professional.premiumSize)
const favorites = useFavoritesStore()
const isFavorite = computed(() => favorites.isFavorite(props.professional.id))
</script>

<template>
  <article
    class="professional-card"
    :class="{
      'is-premium': professional.isPremium,
      'is-premium-wide': professional.isPremium && premiumLayoutSize === 'wide'
    }"
    data-testid="professional-card"
  >
    <NuxtLink class="card-link" :to="`/profissionais/${professional.id}`">
      <NuxtImg
        class="avatar"
        :src="professional.avatar"
        :alt="`Foto de ${professional.name}`"
        loading="lazy"
        width="118"
        height="118"
        sizes="80px sm:96px lg:118px"
        format="webp"
      />

      <div class="card-content">
        <div>
          <div class="card-heading">
            <p class="eyebrow">{{ professional.category }}</p>
            <span v-if="professional.isPremium" class="premium-tag" aria-label="Profissional premium">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m12 3 2.7 5.47 6.03.88-4.36 4.25 1.03 6-5.4-2.84-5.4 2.84 1.03-6-4.36-4.25 6.03-.88L12 3Z" />
              </svg>
              Premium
            </span>
          </div>
          <h2>{{ professional.name }}</h2>
          <p class="profession">{{ professional.profession }}</p>
        </div>

        <div class="meta-row">
          <RatingStars :rating="professional.rating" :reviews="professional.reviews" />
          <span>{{ professional.distanceKm }} km</span>
        </div>

        <div class="card-footer">
          <span class="price">A partir de {{ formattedPrice }}</span>
          <span class="availability">{{ professional.availability }}</span>
        </div>
      </div>
    </NuxtLink>

    <button
      class="favorite-button card-favorite-button"
      type="button"
      :aria-label="isFavorite ? `Remover ${professional.name} dos favoritos` : `Adicionar ${professional.name} aos favoritos`"
      :aria-pressed="isFavorite"
      data-testid="favorite-toggle"
      @click="favorites.toggleFavorite(professional.id)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08A6.01 6.01 0 0 1 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
      </svg>
    </button>
  </article>
</template>
