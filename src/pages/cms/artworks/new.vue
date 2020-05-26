<template>
  <ArtworkForm @submitted="onSubmitted" />
</template>

<script>
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",
  components: { ArtworkForm },
  methods: {
    onSubmitted(artworkData) {
      this.$store.dispatch("cms/artworks/addArtwork", artworkData).then((res) => {
        debugger
        this.$router.push("/cms/artworks")
      })
    },
  },
}
</script>
