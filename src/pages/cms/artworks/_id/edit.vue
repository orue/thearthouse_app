<template>
  <ArtworkForm :title="'Edit Artwork'" :artwork="artwork" @submitted="onArtworkSubmitted" />
</template>

<script>
import { mapGetters } from "vuex"
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",
  components: { ArtworkForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/artists/fetchArtists")
    await store.dispatch("cms/artworks/fetchArtworkById", { artwork_id: params.id })
  },
  computed: {
    ...mapGetters({
      artwork: "cms/artworks/getArtworkById",
    }),
  },
  methods: {
    onArtworkSubmitted(editedArtwork) {
      this.$store.dispatch("cms/artworks/editArtwork", editedArtwork).then(() => {
        this.$router.push("/cms/artworks")
      })
    },
  },
}
</script>
