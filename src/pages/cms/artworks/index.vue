<template>
  <section class="tables">
    <CMSTableHeader :title="'Artworks'" :button-text="'Add Artwork'" :button-to="'/cms/artworks/new'" />
    <ArtworksTable />
    <div />
  </section>
</template>

<script>
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"

export default {
  layout: "dashboard",

  components: {
    ArtworksTable,
    CMSTableHeader,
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
