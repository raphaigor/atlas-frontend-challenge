<script setup lang="ts">
const search = defineModel<string>("search", { required: true });
const category = defineModel<string>("category", { required: true });
const availability = defineModel<string>("availability", { required: true });
const sort = defineModel<string>("sort", { required: true });

defineProps<{
  categories: string[];
  categoryCounts: Record<string, number>;
  total: number;
  visible: number;
}>();
</script>

<template>
  <section
    class="catalog-toolbar"
    aria-label="Busca e filtros de profissionais"
  >
    <div class="search-shell">
      <label class="search-field">
        <span class="visually-hidden">Buscar profissional</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M10.5 4a6.5 6.5 0 0 1 5.15 10.46l4.44 4.45-1.42 1.41-4.43-4.44A6.5 6.5 0 1 1 10.5 4Zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"
          />
        </svg>
        <input
          v-model="search"
          type="search"
          placeholder="Buscar profissional, categoria ou especialidade"
          autocomplete="off"
          data-testid="search-input"
        />
      </label>
    </div>

    <div class="category-rail" aria-label="Categorias">
      <button
        class="category-chip"
        type="button"
        :aria-pressed="category === ''"
        @click="category = ''"
      >
        Todos
        <span>{{
          Object.values(categoryCounts).reduce((sum, count) => sum + count, 0)
        }}</span>
      </button>
      <button
        v-for="item in categories"
        :key="item"
        class="category-chip"
        type="button"
        :aria-pressed="category === item"
        @click="category = item"
      >
        {{ item }}
        <span>{{ categoryCounts[item] ?? 0 }}</span>
      </button>
    </div>

    <div class="filters">
      <button
        class="filter-button"
        type="button"
        aria-label="Filtros disponíveis"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M4 7h10v2H4V7Zm0 8h16v2H4v-2Zm12-9h4v4h-4V6Zm-8 8h4v4H8v-4Z"
          />
        </svg>
        Filtros
      </button>

      <label class="field">
        <span>Categoria</span>
        <select v-model="category" data-testid="category-select">
          <option value="">Todas</option>
          <option v-for="item in categories" :key="item" :value="item">
            {{ item }}
          </option>
        </select>
      </label>

      <label class="field">
        <span>Disponibilidade</span>
        <select v-model="availability" data-testid="availability-select">
          <option value="">Todas</option>
          <option value="Hoje">Hoje</option>
          <option value="Esta semana">Esta semana</option>
          <option value="Agenda flexivel">Agenda flexivel</option>
        </select>
      </label>

      <label class="field field-sort">
        <span>Ordenar</span>
        <select v-model="sort" data-testid="sort-select">
          <option value="recommended">Relevância</option>
          <option value="price-asc">Menor preço</option>
          <option value="price-desc">Maior preço</option>
          <option value="rating-desc">Melhor avaliação</option>
          <option value="distance-asc">Mais perto</option>
        </select>
      </label>

      <p class="result-count">
        <strong>{{ total }}</strong> resultados
      </p>
    </div>
  </section>
</template>
