<template>
  <section class="tables">
    <ArtworkTableHeader
      :title="title"
      :show-all-link="Boolean(artistSlug)"
      :show-all-link-href="'/cms/artworks'"
      :button-text="'Add Artwork'"
      :button-to="'/cms/artworks/new'"
      @changeFilter="changeFilter"
    />
    <ArtworksTable :filter-by-artist-slug="artistSlug" :completed="completed" :published="published" />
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
  data() {
    return {
      artistSlug: this.$route.query ? this.$route.query.artist || "" : "",
    }
  },
  computed: {
    completed() {
      if (this.$route.query && this.$route.query.completed) return this.$route.query.completed === "true"
      else return undefined
    },
    published() {
      if (this.$route.query && this.$route.query.published) return this.$route.query.published === "true"
      else return undefined
    },
    artistSlugNames() {
      return this.$store.getters["cms/artists/artistSlugNames"]
    },
    title() {
      let t = this.artistSlug ? `Artworks: ${this.artistName}` : "Artworks"
      if (this.completed) t += " (completed only)"
      if (this.published) t += " (published only)"
      return t
    },
    artistName() {
      return this.artistSlugNames[this.artistSlug] || this.artistSlug || ""
    },
  },
  methods: {
    changeFilter({ artistSlug }) {
      this.artistSlug = artistSlug
    },
  },
}
</script>
