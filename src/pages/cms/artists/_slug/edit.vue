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
    await store.dispatch("cms/artists/fetchArtistById", { artist_slug: params.slug })
    await store.dispatch("cms/artists/fetchEmails")
    await store.dispatch("cms/artworks/fetchArtworks")
  },

  computed: {
    ...mapGetters({
      artist: "cms/artists/getArtist",
    }),
  },
  methods: {
    onArtistSubmitted(editedArtist) {
      this.$store.dispatch("cms/artists/editArtist", editedArtist).then(() => {
        this.$router.push("/cms/artists")
      })
    },
    onArtistCanceled() {
      this.$router.push("/cms/artists")
    },
  },
}
</script>
