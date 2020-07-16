<template>
  <ArtworkForm :title="'Edit Artwork'" :artwork="artwork" :referrer="referrer" @submitted="onArtworkSubmitted" />
</template>

<script>
import { mapGetters } from "vuex"
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",
  components: { ArtworkForm },
  async fetch({ store, params }) {
    console.log(params)
    await store.dispatch("cms/artists/fetchArtists")
    await store.dispatch("cms/artworks/fetchArtworkById", { artwork_id: params.slug })
  },
  computed: {
    ...mapGetters({
      artwork: "cms/artworks/getArtworkById",
    }),
    referrer() {
      const query = this.$router.history.current.query
      if (query.referrer) {
        return query.referrer
      } else {
        return "/cms/artworks"
      }
    },
  },
  methods: {
    onArtworkSubmitted(editedArtwork) {
      this.$store.dispatch("cms/artworks/editArtwork", editedArtwork).then(() => {
        this.$router.push(this.referrer)
      })
    },
  },
}
</script>
