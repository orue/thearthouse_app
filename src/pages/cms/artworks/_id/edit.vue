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
    await store.dispatch("cms/artists/fetchArtists")
    await store.dispatch("cms/artworks/fetchArtworkById", { artwork_id: params.id })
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
        return ""
      }
    },
  },
  methods: {
    onArtworkSubmitted(editedArtwork) {
      if (this.referrer) {
        this.$store.dispatch("cms/artworks/editArtwork", editedArtwork).then(() => {
          this.$router.push(this.referrer)
        })
      } else {
        this.$router.push("/cms/artworks")
      }
    },
  },
}
</script>
