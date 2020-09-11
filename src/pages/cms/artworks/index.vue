<template>
  <section class="tables">
    <ArtworkTableHeader
      :title="title"
      :show-all-link="Boolean(artistSlug)"
      :show-all-link-href="'/cms/artworks'"
      :button-text="'Add Artwork'"
      :button-to="'/cms/artworks/new'"
    />
    <ArtworksTable :filter-by-artist-slug="artistSlug" />
    <div />
  </section>
</template>

<script>
import ArtworkTableHeader from "@/components/cms/artworks/ArtworkTableHeader"
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"
import { mapGetters } from "vuex"

export default {
  layout: "dashboard",

  components: {
    ArtworksTable,
    ArtworkTableHeader,
  },
  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks", {})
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
    artistSlugNames() {
      return this.$store.getters["cms/artists/artistSlugNames"]
    },
    title() {
      return this.artistSlug ? `Artworks: ${this.artistName}` : "Artworks"
    },
    artistName() {
      return this.artistSlugNames[this.artistSlug] || this.artistSlug || ""
    },
  },
}
</script>
