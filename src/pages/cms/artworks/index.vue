<template>
  <section class="tables">
    <ArtworkTableHeader
      :filter="filter"
      :show-all-link="Boolean(artistSlug)"
      :show-all-link-href="'/cms/artworks'"
      :button-text="'Add Artwork'"
      :button-to="'/cms/artworks/new'"
      :initial-artist-slug="artistSlug"
      :initial-completed="completed"
      :initial-published="published"
      @changeFilter="changeFilter"
    />
    <ArtworksTable
      :filter-by-artist-slug="artistSlug"
      :completed="completed"
      :published="published"
      :filter-by-artwork-title="artworkTitle"
    />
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
      artworkTitle: this.$route.query ? this.$route.query.artworkTitle || "" : "",
    }
  },
  computed: {
    artistSlugNames() {
      return this.$store.getters["cms/artists/artistSlugNames"]
    },
    filter() {
      let t = this.artistName + " "
      if (this.completed === true) t += "(complete only) "
      else if (this.completed === false) t += "(incomplete only) "
      if (this.published === true) t += "(published only) "
      else if (this.published === false) t += "(unpublished only) "
      return t
    },
    artistName() {
      return this.artistSlugNames[this.artistSlug] || this.artistSlug || ""
    },
  },
  methods: {
    changeFilter({ artistSlug, artworkTitle, completed, published }) {
      this.artistSlug = artistSlug
      this.artworkTitle = artworkTitle
      this.completed = completed
      this.published = published
    },
  },
  head() {
    return { title: "CMS Artworks - The Art House Gallery" }
  },
}
</script>
