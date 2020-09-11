<template>
  <ArtworkForm
    :title="'Edit Artwork'"
    :artwork="artwork"
    :referrer="referrer"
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
    }),
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) return this.$nuxt.context.from.fullPath
      else return "/cms/artworks"
    },
    artistSlug() {
      return this.$route.query.artist || ""
    },
  },
  methods: {
    onSubmitted(editedArtwork) {
      this.$store.dispatch("cms/artworks/editArtwork", editedArtwork).then(() => {
        this.$router.push(this.referrer)
      })
    },
    onCanceled(editedArtwork) {
      this.$router.push(this.referrer)
    },
  },
}
</script>
