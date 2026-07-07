<script setup lang="ts">
const favorites = useFavoritesStore()
</script>

<template>
  <div>
    <header class="app-header">
      <nav class="brand" aria-label="Navegacao principal">
        <NuxtLink class="brand-home" to="/" aria-label="Ir para o catalogo">
          <span class="brand-mark">A</span>
          <span class="brand-copy">
            <strong>Atlas Pro</strong>
            <small>Catálogo de profissionais</small>
          </span>
        </NuxtLink>

        <div class="header-nav">
          <NuxtLink to="/" class="nav-link">Catálogo</NuxtLink>
          <NuxtLink to="/favoritos" class="nav-link favorite-nav-link" data-testid="favorites-nav-link">
            Favoritos
            <span class="favorite-count" aria-label="Total de favoritos">{{ favorites.count }}</span>
          </NuxtLink>
        </div>
      </nav>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
