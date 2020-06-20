<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>
            <nuxt-link to="/artworks">
              Artworks
            </nuxt-link>
          </li>
          <li>{{ artwork.title }}</li>
          <li>View Artwork on Wall</li>
        </ul>
      </div>
    </div>
    <section class="ptb-60">
      <div id="WallImageDiv" ref="WallImageDiv">
        <ViewArtworkOnWall :artwork="artwork" :walls="walls" :artworks="artworks" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import ViewArtworkOnWall from "@/components/UI/ViewArtworkOnWall"

export default {
  name: "ShowArtwork",
  components: { ViewArtworkOnWall },
  async fetch({ store, params }) {
    await store.dispatch("artworks/fetchArtworksByArtistId", "stasi-bobo-ligon")
    await store.dispatch("artworks/fetchArtworkBySlug", params.slug)
    await store.dispatch("artworks/fetchWalls")
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.artworks.artwork
      },
      walls: (state) => {
        return state.artworks.walls
      },
      artworks: (state) => {
        return state.artworks.artworks
      },
    }),
    imageUrl() {
      return this.artwork.imageUrls[0]
    },
    wall() {
      return this.walls.find((wall) => {
        return wall.name == "615wall"
      })
    },
  },
  head() {
    return {
      title: `${this.artwork.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped></style>
