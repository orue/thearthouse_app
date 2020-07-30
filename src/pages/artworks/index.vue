<template>
  <div>
    <nuxt-link v-for="artwork in artworks" :key="artwork.id" :to="artwork.url">
      {{ artwork.title }} by {{ artwork.artist }}
    </nuxt-link>
  </div>
</template>

<script>
import { mapState } from "vuex"

export default {
  name: "Artworks",
  async fetch({ store, params }) {
    await store.dispatch("artworks/fetchArtworks")
    await store.dispatch("artworks/fetchWalls")
  },
  computed: {
    ...mapState({
      artworks: (state) => {
        return state.artworks.artworks.map((artwork) => {
          return {
            id: artwork.id,
            slug: artwork.slug,
            title: artwork.title,
            artist: artwork.artist.name,
            url: `/artworks/${artwork.slug}`,
          }
        })
      },
      artwork: (state) => {
        return state.artworks.artwork
      },
      walls: (state) => {
        return state.artworks.walls
      },
    }),
  },
}
</script>
<style lang="scss" scoped></style>
