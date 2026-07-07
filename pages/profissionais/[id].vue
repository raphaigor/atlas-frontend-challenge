<script setup lang="ts">
const route = useRoute()
const { professionals } = useProfessionals()

const professional = computed(() => professionals.find((item) => item.id === Number(route.params.id)))

if (!professional.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Profissional nao encontrado'
  })
}

useSeoMeta({
  title: () => `${professional.value?.name} - ${professional.value?.profession} | Atlas Pro`,
  description: () => professional.value?.description ?? 'Perfil de profissional autonomo no Atlas Pro.'
})
</script>

<template>
  <div class="detail-page">
    <ProfessionalDetail v-if="professional" :professional="professional" />
  </div>
</template>
