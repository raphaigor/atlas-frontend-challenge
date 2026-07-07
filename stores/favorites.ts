const favoritesStorageKey = 'atlas-pro:favorites'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    ids: [] as number[],
    hasHydrated: false
  }),
  getters: {
    count: (state) => state.ids.length,
    favoriteIds: (state) => state.ids,
    isFavorite: (state) => {
      return (id: number) => state.ids.includes(id)
    }
  },
  actions: {
    hydrate() {
      if (!import.meta.client || this.hasHydrated) return

      try {
        const savedIds = window.localStorage.getItem(favoritesStorageKey)
        const parsedIds = savedIds ? JSON.parse(savedIds) : []

        this.ids = Array.isArray(parsedIds)
          ? parsedIds.filter((id): id is number => Number.isInteger(id))
          : []
      } catch {
        this.ids = []
      } finally {
        this.hasHydrated = true
      }
    },
    persist() {
      if (!import.meta.client) return

      window.localStorage.setItem(favoritesStorageKey, JSON.stringify(this.ids))
    },
    toggleFavorite(id: number) {
      this.ids = this.isFavorite(id)
        ? this.ids.filter((favoriteId) => favoriteId !== id)
        : [...this.ids, id]

      this.persist()
    },
    removeFavorite(id: number) {
      this.ids = this.ids.filter((favoriteId) => favoriteId !== id)
      this.persist()
    }
  }
})
