<script setup lang="ts">
import {
  filterAndSortProfessionals,
  type ProfessionalSortOption,
} from "~/utils/catalog";
import type { ProfessionalPremiumSize } from "~/types/professional";

const { professionals, categories } = useProfessionals();

const search = ref("");
const category = ref("");
const availability = ref("");
const sort = ref<ProfessionalSortOption>("recommended");
const pageSize = 24;
const visibleCount = ref(0);
const isInitialLoading = ref(true);
const isLoadingMore = ref(false);
const sentinel = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;
let loadingTimer: ReturnType<typeof setTimeout> | null = null;

const filteredProfessionals = computed(() =>
  filterAndSortProfessionals(professionals, {
    search: search.value,
    category: category.value,
    availability: availability.value,
    sort: sort.value,
  }),
);

const visibleProfessionals = computed(() =>
  filteredProfessionals.value.slice(0, visibleCount.value),
);
const hasMore = computed(
  () => visibleCount.value < filteredProfessionals.value.length,
);
const categoryCounts = computed<Record<string, number>>(() =>
  professionals.reduce<Record<string, number>>((counts, professional) => {
    counts[professional.category] = (counts[professional.category] ?? 0) + 1;
    return counts;
  }, {}),
);
const visibleProfessionalCards = computed(() => {
  let desktopColumn = 1;

  return visibleProfessionals.value.map((professional) => {
    const canUseWideLayout =
      professional.isPremium &&
      professional.premiumSize === "wide" &&
      desktopColumn !== 3;
    const layoutSize: ProfessionalPremiumSize = canUseWideLayout
      ? "wide"
      : "standard";
    const span = layoutSize === "wide" ? 2 : 1;

    desktopColumn += span;
    if (desktopColumn > 3) desktopColumn = 1;

    return {
      professional,
      layoutSize,
    };
  });
});

watch([search, category, availability, sort], () => {
  resetList();
});

function loadInitialPage() {
  isInitialLoading.value = true;
  visibleCount.value = 0;

  scheduleLoading(() => {
    visibleCount.value = Math.min(pageSize, filteredProfessionals.value.length);
    isInitialLoading.value = false;
  }, 420);
}

function loadMore() {
  if (isInitialLoading.value || isLoadingMore.value || !hasMore.value) return;

  isLoadingMore.value = true;

  scheduleLoading(() => {
    visibleCount.value = Math.min(
      visibleCount.value + pageSize,
      filteredProfessionals.value.length,
    );
    isLoadingMore.value = false;
  }, 680);
}

function resetList() {
  isLoadingMore.value = false;
  loadInitialPage();
}

function scheduleLoading(callback: () => void, delay: number) {
  if (loadingTimer) clearTimeout(loadingTimer);
  loadingTimer = setTimeout(callback, delay);
}

onMounted(() => {
  loadInitialPage();

  if (!sentinel.value) return;

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) loadMore();
    },
    {
      rootMargin: "360px 0px 360px",
    },
  );

  observer.observe(sentinel.value);
});

onBeforeUnmount(() => {
  if (loadingTimer) clearTimeout(loadingTimer);
  observer?.disconnect();
});

useSeoMeta({
  title: "Atlas Pro - Encontre profissionais autônomos",
  description:
    "Busque, filtre e compare profissionais autônomos por preço, avaliação, distância e disponibilidade.",
});
</script>

<template>
  <div class="home-page">
    <FilterBar
      v-model:search="search"
      v-model:category="category"
      v-model:availability="availability"
      v-model:sort="sort"
      :categories="categories"
      :category-counts="categoryCounts"
      :total="filteredProfessionals.length"
      :visible="visibleProfessionals.length"
    />

    <section
      v-if="isInitialLoading"
      class="cards-grid"
      aria-label="Carregando profissionais"
      data-testid="skeleton-grid"
    >
      <ProfessionalCardSkeleton
        v-for="item in pageSize"
        :key="`initial-skeleton-${item}`"
      />
    </section>

    <section
      v-else-if="visibleProfessionals.length"
      class="cards-grid"
      aria-label="Lista de profissionais"
      data-testid="professionals-grid"
    >
      <ProfessionalCard
        v-for="card in visibleProfessionalCards"
        :key="card.professional.id"
        :professional="card.professional"
        :layout-size="card.layoutSize"
      />
      <ProfessionalCardSkeleton
        v-for="item in 6"
        v-if="isLoadingMore"
        :key="`more-skeleton-${item}`"
      />
    </section>

    <section v-else class="empty-state" data-testid="empty-state">
      <h2>Nenhum profissional encontrado</h2>
      <p>Tente remover filtros ou buscar por outra profissao.</p>
    </section>

    <div
      ref="sentinel"
      class="infinite-scroll-sentinel"
      aria-hidden="true"
      data-testid="infinite-scroll-sentinel"
    />

    <div
      v-if="!isInitialLoading && hasMore"
      class="loading-status"
      role="status"
      aria-live="polite"
      data-testid="loading-status"
    >
      <span v-if="isLoadingMore">Buscando mais profissionais...</span>
      <span v-else>Role para ver mais profissionais</span>
    </div>
  </div>
</template>
