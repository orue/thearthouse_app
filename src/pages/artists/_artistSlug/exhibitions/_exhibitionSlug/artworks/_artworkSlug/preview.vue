<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Exhibitions', url: '/exhibitions' },
        { text: exhibition.title, url: exhibition.url },
        { text: 'Artworks', url: exhibition.url },
        { text: artwork.title, url: artwork.url },
        { text: 'Viewing Room', url: '' },
      ]"
    />
    <section class="ptb-60">
      <div class="container" oncontextmenu="return false">
        <div class="section-title">
          <h2><span class="dot" /> Viewing Room</h2>
        </div>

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
import BreadCrumbs from "@/components/UI/BreadCrumbs"

import { mapState } from "vuex"
import ViewingRoom from "@/components/frontEnd/artworks/ViewingRoom"

export default {
  name: "ArtworkPreview",
  components: { ViewingRoom, BreadCrumbs },
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/exhibitions/fetchSubmissionArtwork", {
      exhibitionSlug: params.exhibitionSlug,
      artworkSlug: params.artworkSlug,
    })
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
    await store.dispatch("frontEnd/artworks/fetchWalls")
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        const artwork = state.frontEnd.exhibitions.submissionArtwork || {}
        artwork.imageUrl = artwork.coverImageUrl
        artwork.height = artwork.size.height
        artwork.width = artwork.size.width
        return artwork
      },
      exhibition: (state) => {
        return state.frontEnd.exhibitions.exhibition || {}
      },
      artworks: (state) => {
        return state.frontEnd.artworks.artworkPreviewData || []
      },
      artist: (state) => {
        return { name: this.artistName, slug: "" }
      },
      wall: (state) => {
        return state.frontEnd.artworks.wall
      },
      walls: (state) => {
        return state.frontEnd.artworks.walls || []
      },
    }),
    artistName() {
      return this.artwork.artistInfo.address.name || ""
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
</style>
