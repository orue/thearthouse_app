<template>
  <section class="tables">
    <ArtworksHeader />
    <ArtworksTable />
    <div />
  </section>
</template>

<script>
import ArtworksHeader from "@/components/cms/artworks/ArtworksHeader"
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"

export default {
  layout: "dashboard",

  components: {
    ArtworksTable,
    ArtworksHeader,
  },
  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks")
    await store.dispatch("cms/artists/fetchArtists")
  },
  data: function () {
    return {
      artistId: {
        type: String,
        required: false,
        default() {
          return ""
        },
      },
    }
  },
  computed: {
    title() {
      return this.artistId ? `Artworks: ${this.artistId} <show all>` : "Artworks"
    },
  },
  created() {
    if (this.$route.query) {
      this.artistId = this.$route.query.artistId
    }
  },
}
</script>
