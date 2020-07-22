<template>
  <section class="tables">
    <CMSTableHeader
      :title="title"
      :show-all-link="Boolean(artistSlug)"
      :show-all-link-href="'/cms/artworks'"
      :button-text="'Add Artwork'"
      :button-to="'/cms/artworks/new'"
    />
    <ArtworksTable />
    <div />
  </section>
</template>

<script>
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"
import { mapGetters } from "vuex"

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
  computed: {
    artistSlug() {
      if (this.$route.query) {
        return this.$route.query.artist
      } else {
        return ""
      }
    },
    artistSlugs() {
      return this.$store.getters["cms/artists/artistSlugs"]
    },
    title() {
      return this.artistSlug ? `Artworks: ${this.artistName}` : "Artworks"
    },
    artistName() {
      return this.artistSlugs[this.artistSlug] || this.artistSlug || ""
    },
  },
}
</script>
