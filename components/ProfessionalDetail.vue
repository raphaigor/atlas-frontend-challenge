<script setup lang="ts">
import type { Professional } from '~/types/professional'

const props = defineProps<{
  professional: Professional
}>()

const formattedPrice = computed(() =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  }).format(props.professional.price)
)

const responseTime = computed(() => {
  if (props.professional.responseTimeMinutes < 60) {
    return `${props.professional.responseTimeMinutes} min`
  }

  return `${Math.round(props.professional.responseTimeMinutes / 60)} h`
})

const favorites = useFavoritesStore()
const isFavorite = computed(() => favorites.isFavorite(props.professional.id))
</script>

<template>
  <article class="detail">
    <section class="detail-hero">
      <NuxtImg
        class="detail-avatar"
        :src="professional.avatar"
        :alt="`Foto de ${professional.name}`"
        width="180"
        height="180"
        sizes="132px sm:180px"
        format="webp"
        loading="eager"
      />

      <div class="detail-intro">
        <p class="eyebrow">{{ professional.category }}</p>
        <h1>{{ professional.name }}</h1>
        <p class="profession">{{ professional.profession }}</p>
        <RatingStars :rating="professional.rating" :reviews="professional.reviews" />
        <p class="description">{{ professional.description }}</p>

        <div class="detail-actions">
          <a class="primary-action" href="mailto:contato@atlaspro.local">Solicitar orcamento</a>
          <button
            class="secondary-action favorite-detail-button"
            type="button"
            :aria-pressed="isFavorite"
            data-testid="detail-favorite-toggle"
            @click="favorites.toggleFavorite(professional.id)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08A6.01 6.01 0 0 1 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
            </svg>
            {{ isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos' }}
          </button>
          <NuxtLink class="secondary-action" to="/">Voltar</NuxtLink>
        </div>
      </div>
    </section>

    <section class="stats-grid" aria-label="Resumo do profissional">
      <div>
        <strong>{{ formattedPrice }}</strong>
        <span>valor inicial</span>
      </div>
      <div>
        <strong>{{ professional.distanceKm }} km</strong>
        <span>{{ professional.neighborhood }}, {{ professional.city }}</span>
      </div>
      <div>
        <strong>{{ professional.completedJobs }}</strong>
        <span>servicos concluidos</span>
      </div>
      <div>
        <strong>{{ responseTime }}</strong>
        <span>tempo medio de resposta</span>
      </div>
    </section>

    <section class="detail-grid">
      <div class="panel">
        <h2>Servicos</h2>
        <ul class="service-list">
          <li v-for="service in professional.services" :key="service">{{ service }}</li>
        </ul>
      </div>

      <div class="panel">
        <h2>Diferenciais</h2>
        <ul class="tag-list">
          <li v-for="specialty in professional.specialties" :key="specialty">{{ specialty }}</li>
          <li>{{ professional.availability }}</li>
        </ul>
      </div>
    </section>

    <section class="gallery-section">
      <h2>Galeria</h2>
      <div class="gallery">
        <NuxtImg
          v-for="image in professional.gallery"
          :key="image"
          :src="image"
          alt="Exemplo visual de servico realizado"
          loading="lazy"
          width="480"
          height="320"
          sizes="100vw sm:50vw lg:360px"
          format="webp"
        />
      </div>
    </section>
  </article>
</template>
