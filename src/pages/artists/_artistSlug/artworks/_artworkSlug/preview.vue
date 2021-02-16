<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Artists', url: '/artists' },
        { text: artist.name, url: artist.url },
        { text: artwork.title, url: artworkUrl },
        { text: 'Preview', url: '' },
      ]"
    />
    <section class="ptb-60">
      <div class="container" oncontextmenu="return false">
        <div class="section-title">
          <h2><span class="dot" /> Viewing Room</h2>
        </div>
        <div class="p-3 text-center">
          <h3>
            <span>{{ artwork.title }}</span> by <span class="text-primary">{{ artist.name }}</span>
          </h3>
        </div>
        <ViewingRoom
          :artwork="artwork"
          :artworks="artworks"
          :artist-name="artistName"
          @artworkChanged="artworkChanged"
          @wallChanged="wallChanged"
        />
        <hr />
        <div class="container-fluid">
          <div class="row b-flex">
            <div class="card-title py-4 pl-4">
              <h4>
                Select another artwork by <span class="text-primary">{{ artist.name }}</span> to see it in the Viewing Room
              </h4>
            </div>
            <ArtworkCardGroup :artworks="artworks" :artist-name="artist.name" image-field-name="thumbUrl" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import BreadCrumbs from "@/components/UI/BreadCrumbs"

import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup.vue"
import { mapState } from "vuex"
import ViewingRoom from "@/components/frontEnd/artworks/ViewingRoom"

export default {
  name: "ArtworkPreview",
  components: { ViewingRoom, ArtworkCardGroup, BreadCrumbs },
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchViewingRoomData", params.artistSlug)
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
    await store.dispatch("frontEnd/artworks/fetchWalls")
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      artworks: (state) => {
        const artworks = state.frontEnd.artworks.artworkPreviewData || []
        return artworks.map((a) => {
          return { ...a, url: `${a.url}/preview` }
        })
      },
      artist: (state) => {
        return state.frontEnd.artworks.artist
      },
      wall: (state) => {
        return state.frontEnd.artworks.wall
      },
      walls: (state) => {
        return state.frontEnd.artworks.walls || []
      },
    }),
    artworkUrl() {
      return `${this.artist.url}/artworks/${this.artwork.slug}`
    },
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
<style lang="scss" scoped>
.section-title h2 .dot {
  border: 1px solid #df8023;
}
.section-title h2 .dot::before {
  // background: #222222;
  background: #df8023;
}
@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
</style>
