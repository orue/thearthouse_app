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
      completed: this.$route.query && this.$route.query.completed ? this.$route.query.completed === "true" : undefined,
      published: this.$route.query && this.$route.query.published ? this.$route.query.published === "true" : undefined,
    }
  },
  computed: {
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
    changeFilter({ artistSlug, completed, published }) {
      this.artistSlug = artistSlug
      this.completed = completed
      this.published = published
    },
  },
}
</script>
