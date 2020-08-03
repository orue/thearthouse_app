<template>
  <ArtworkForm :artwork="artwork" :title="'New Artwork'" @submitted="onSubmitted" @canceled="onCanceled" />
</template>

<script>
import { mapGetters } from "vuex"
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",

  components: { ArtworkForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/artworks/addArtwork", { title: "", artist: { slug: "", name: "" }, images: [] })
  },

  computed: {
    ...mapGetters({
      artwork: "cms/artworks/getArtwork",
    }),
  },

  methods: {
    onSubmitted(editedArtwork) {
      this.$store.dispatch("cms/artworks/editArtwork", editedArtwork).then(() => {
        this.$router.push("/cms/artworks")
      })
    },
    onCanceled(editedArtwork) {
      this.$store.dispatch("cms/artworks/deleteArtwork", editedArtwork).then(() => {
        this.$router.push("/cms/artworks")
      })
    },
  },
}
</script>
