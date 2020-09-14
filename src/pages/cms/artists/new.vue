<template>
  <ArtistForm
    :artist="artist"
    :title="'New Artist'"
    :cancel-button="'cancelNew'"
    @cancelEdit="onCanceledEdit"
    @cancelNew="onCanceledNew"
  />
</template>

<script>
import { mapGetters } from "vuex"
import ArtistForm from "@/components/cms/artists/ArtistForm"

export default {
  layout: "dashboard",

  components: { ArtistForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/artists/addArtist", {})
  },

  computed: {
    ...mapGetters({
      artist: "cms/artists/getArtist",
    }),
  },
  methods: {
    onCanceledEdit(editedArtist) {
      this.$router.push("/cms/artists")
    },
    onCanceledNew(editedArtist) {
      this.$store.dispatch("cms/artists/deleteArtist", editedArtist).then(() => {
        this.$router.push("/cms/artists")
      })
    },
  },
}
</script>
