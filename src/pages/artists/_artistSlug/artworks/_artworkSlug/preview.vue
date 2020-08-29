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
            <nuxt-link to="/artists">
              Artists
            </nuxt-link>
          </li>
          <li>
            <nuxt-link :to="artist.url">
              {{ artist.name }}
            </nuxt-link>
          </li>
          <li>
            Artworks
          </li>
          <li>
            <nuxt-link :to="artworkUrl">
              {{ artwork.title }}
            </nuxt-link>
          </li>
          <li>
            Preview
          </li>
        </ul>
      </div>
    </div>
    <section class="ptb-60">
      <div id="WallImageDiv" ref="WallImageDiv">
        <ViewingRoom
          :artwork="artwork"
          :artworks="artworks"
          :artist-name="artistName"
          @artworkChanged="artworkChanged"
          @wallChanged="wallChanged"
        />
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import ViewingRoom from "@/components/frontEnd/artworks/ViewingRoom"

export default {
  name: "ArtworkPreview",
  components: { ViewingRoom },
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchArtworkPreviewData", params.artistSlug)
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
    await store.dispatch("frontEnd/artworks/fetchWalls")
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      artworks: (state) => {
        return state.frontEnd.artworks.artworkPreviewData
      },
      artist: (state) => {
        return state.frontEnd.artworks.artist
      },
      artworkUrl: (state) => {
        return state.frontEnd.artworks.artwork.url
      },
      wall: (state) => {
        return state.frontEnd.artworks.wall
      },
      walls: (state) => {
        return state.frontEnd.artworks.walls || []
      },
    }),
    artistName() {
      return this.artist ? this.artist.name || "" : ""
    },
  },
  methods: {
    artworkChanged({ id }) {
      const newArtwork = this.artworks.find((a) => a.id === id)
      this.$store.commit("frontEnd/artworks/setArtwork", newArtwork)
    },
    wallChanged(newWall) {
      this.$store.commit("frontEnd/artworks/setWall", newWall)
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
