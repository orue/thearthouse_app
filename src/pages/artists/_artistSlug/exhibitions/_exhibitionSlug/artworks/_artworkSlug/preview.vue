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
    <section class="ptb-60 d-none d-sm-block d-md-none">
      <div class="container" oncontextmenu="return false">
        <div class="section-title">
          <h2><span class="dot" /> Viewing Room</h2>
        </div>
        <div class="p-3 text-center">
          <h4>The viewing room feature is not supported on small screens</h4>
        </div>
      </div>
    </section>
    <section class="ptb-60 d-none d-sm-none d-md-block">
      <div class="container" oncontextmenu="return false">
        <div class="section-title">
          <h2><span class="dot" /> Viewing Room</h2>
        </div>
        <div class="p-3 text-center">
          <h3>
            <span>{{ artwork.title }}</span> by <span class="text-primary">{{ artist.name }}</span>
          </h3>
        </div>
        <ViewingRoom :artwork="artwork" :artworks="artworks" :artist-name="artistName" />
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
  async middleware({ store, params }) {
    console.log("middleware", { params })
    await store.dispatch("frontEnd/viewingRoom/fetchWalls")
    await store.dispatch("frontEnd/exhibitions/fetchSubmissionArtwork", {
      exhibitionSlug: params.exhibitionSlug,
      artworkSlug: params.artworkSlug,
    })
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        const artwork = state.frontEnd.exhibitions.submissionArtwork || {}
        artwork.imageUrl = artwork.coverImageUrl
        artwork.height = artwork.size.height
        artwork.width = artwork.size.width
        artwork.artistName = artwork?.artistInfo?.address?.name || ""
        return artwork
      },
      exhibition: (state) => {
        return state.frontEnd.exhibitions.exhibition || {}
      },
      artworks: (state) => {
        return state.frontEnd.artworks.artworkPreviewData || []
      },
      wall: (state) => {
        return state.frontEnd.artworks.wall
      },
      walls: (state) => {
        return state.frontEnd.artworks.walls || []
      },
    }),
    artist() {
      return { name: this.artwork.artistName, slug: "" }
    },
    artistName() {
      return this.artist.name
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
