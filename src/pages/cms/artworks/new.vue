<template>
  <ArtworkForm :title="'New Artwork'" :artwork="artwork" @submitted="onSubmitted" />
</template>

<script>
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",
  components: { ArtworkForm },
  async fetch({ store }) {
    await store.dispatch("cms/artists/fetchArtists")
    // await store.dispatch("cms/artworks/createNew")
  },
  data() {
    return {
      artwork: {
        title: "",
        artist: { id: "", name: "" },
        images: [],
      },
    }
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
