<template>
  <ArtworkForm2 :title="'Edit Artwork'" :artwork="artwork" :referrer="referrer" @submitted="onArtworkSubmitted" />
</template>

<script>
import { mapGetters } from "vuex"
import ArtworkForm2 from "@/components/cms/artworks/ArtworkForm2"

export default {
  layout: "dashboard",
  components: { ArtworkForm2 },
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
      this.$store.dispatch("cms/artworks/editArtwork", editedArtwork).then(() => {
        if (this.referrer) {
          this.$router.push(this.referrer)
        } else {
          this.$router.push("/cms/artworks")
        }
      })
    },
  },
}
</script>
