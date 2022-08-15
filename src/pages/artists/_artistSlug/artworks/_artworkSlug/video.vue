<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Artists', url: '/artists' },
        { text: artist.name, url: artist.url },
        { text: artwork.title, url: artworkUrl },
        { text: 'Video', url: '' },
      ]"
    />
    <section class="ptb-60 d-block d-sm-block d-md-none">
      <div class="container" oncontextmenu="return false">
        <div class="section-title">
          <h2><span class="dot" />{{ artwork.title }}</h2>
        </div>
        <div class="p-3 text-center">
          <p>HELLO, NEWMAN - videoUrl = {{ videoUrl }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import BreadCrumbs from "@/components/UI/BreadCrumbs"

import { mapState } from "vuex"

export default {
  name: "ArtworkVideo",
  components: { BreadCrumbs },
  async middleware({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      artist: (state) => {
        return state.frontEnd.artworks.artist
      },
    }),
    videoUrl() {
      return this.artwork.videoUrl || ""
    },
    artworkUrl() {
      return `${this.artist.url}/artworks/${this.artwork.slug}`
    },
    artistName() {
      return this.artist ? this.artist.name || "" : ""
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
