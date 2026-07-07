<script setup lang="ts">
defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
    message?: string
  }
}>()
</script>

<template>
  <main class="error-page">
    <p class="eyebrow">Erro {{ error.statusCode ?? 500 }}</p>
    <h1>{{ error.statusMessage ?? 'Algo saiu do esperado' }}</h1>
    <p>{{ error.message }}</p>
    <NuxtLink class="primary-action" to="/">Voltar para o catalogo</NuxtLink>
  </main>
</template>
