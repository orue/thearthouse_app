<template>
  <ArtistForm :title="'New Artist'" @submitted="onSubmitted" />
</template>

<script>
import ArtistForm from "@/components/cms/artists/ArtistForm"

export default {
  layout: "dashboard",
  components: { ArtistForm },
  methods: {
    onSubmitted(artistData) {
      this.$store.dispatch("cms/artists/addArtist", artistData).then(() => {
        this.$router.push("/cms/artists")
      })
    },
  },
}
</script>
