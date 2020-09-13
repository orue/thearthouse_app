<template>
  <ArtworkForm
    :key="artwork.id"
    :title="'Edit Artwork'"
    :artwork="artwork"
    :referrer="referrer"
    :next-artwork="nextArtwork"
    :previous-artwork="previousArtwork"
    @submitted="onSubmitted"
    @canceled="onCanceled"
  />
</template>

<script>
import { mapGetters } from "vuex"
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",
  components: { ArtworkForm },
  async fetch({ store, params }) {
    await store.dispatch("cms/artists/fetchArtists")
    await store.dispatch("cms/artworks/fetchArtworkBySlug", params.artworkSlug)
    await store.dispatch("cms/artworks/fetchArtworks", { artistSlug: this.artistSlug })
  },
  computed: {
    ...mapGetters({
      artwork: "cms/artworks/getArtwork",
      nextArtwork: "cms/artworks/nextArtwork",
      previousArtwork: "cms/artworks/previousArtwork",
    }),
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) {
        return this.$nuxt.context.from.fullPath
      } else return "/cms/artworks"
    },
    artistSlug() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.query && this.$nuxt.context.from.query.artist)
        return this.$nuxt.context.from.query.artist
      else return ""
    },
  },
  methods: {
    onSubmitted(editedArtwork) {
      this.$store.dispatch("cms/artworks/editArtwork", editedArtwork).then(() => {
        this.$router.push(this.referrer)
      })
    },
    onCanceled(_) {
      this.$router.push(this.referrer)
    },
  },
}
</script>
