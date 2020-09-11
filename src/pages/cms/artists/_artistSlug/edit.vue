<template>
  <ArtistForm :title="'Edit Artist'" :artist="artist" @submitted="onArtistSubmitted" @canceled="onArtistCanceled" />
</template>

<script>
import { mapGetters } from "vuex"
import ArtistForm from "@/components/cms/artists/ArtistForm"

export default {
  layout: "dashboard",
  components: { ArtistForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/artists/fetchArtistBySlug", { artist_slug: params.artistSlug })
    await store.dispatch("cms/artists/fetchEmails")

    // this is only needed for the "next artwork" link
    await store.dispatch("cms/artworks/fetchArtworks", { artistSlug: params.artistSlug })
  },

  computed: {
    ...mapGetters({
      artist: "cms/artists/getArtist",
    }),
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) return this.$nuxt.context.from.fullPath
      else return "/cms/artists"
    },
  },
  methods: {
    onArtistSubmitted(editedArtist) {
      this.$store.dispatch("cms/artists/editArtist", editedArtist).then(() => {
        this.$router.push(this.referrer)
      })
    },
    onArtistCanceled() {
      this.$router.push(this.referrer)
    },
  },
}
</script>
