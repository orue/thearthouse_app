<template>
  <ArtworkForm :title="'New Artwork'" @submitted="onSubmitted" />
</template>

<script>
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",
  components: { ArtworkForm },
  async fetch({ store }) {
    await store.dispatch("cms/artists/fetchArtists")
  },
  methods: {
    onSubmitted(artworkData) {
      this.$store.dispatch("cms/artworks/addArtwork", artworkData).then((res) => {
        this.$router.push("/cms/artworks")
      })
    },
  },
}
</script>
