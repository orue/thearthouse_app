<template>
  <ArtistForm :artist="artist" @submit="onSubmitted" />
</template>

<script>
import { mapGetters } from "vuex"
import ArtistForm from "@/components/cms/artists/ArtistForm"

export default {
  layout: "dashboard",

  components: { ArtistForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/artists/fetchArtistById", { artist_id: params.id })
  },

  computed: {
    ...mapGetters({
      artist: "cms/artists/getArtistById",
    }),
  },
  methods: {
    onSubmitted(editedArtist) {
      this.$store.dispatch("cms/artists/editArtist", editedArtist).then(() => {
        this.$router.push("/cms/artists")
      })
    },
  },
}
</script>
