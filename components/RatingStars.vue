<script setup lang="ts">
defineProps<{
  rating: number
  reviews?: number
}>()
</script>

<template>
  <span class="rating" :aria-label="`Avaliacao media ${rating} de 5`">
    <span aria-hidden="true">★★★★★</span>
    <strong>{{ rating.toFixed(1) }}</strong>
    <small v-if="reviews">({{ reviews }})</small>
  </span>
</template>
