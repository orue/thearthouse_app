<template>
  <ArtworkForm
    :key="artwork.id"
    :artwork="artwork"
    :title="'New Artwork'"
    :cancel-button="'cancelNew'"
    @cancelEdit="onCanceledEdit"
    @cancelNew="onCanceledNew"
  />
</template>

<script>
import { mapGetters } from "vuex"
import ArtworkForm from "@/components/cms/artworks/ArtworkForm"

export default {
  layout: "dashboard",

  components: { ArtworkForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/artworks/addArtwork", {
      title: "",
      artist: { slug: "", name: "" },
      images: [],
      isEditioned: false,
      isFramed: false,
    })
  },

  computed: {
    ...mapGetters({
      artwork: "cms/artworks/getArtwork",
    }),
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) {
        if (this.$nuxt.context.from.fullPath.endsWith("/new")) {
          return "/cms/artworks"
        } else {
          return this.$nuxt.context.from.fullPath
        }
      } else return "/cms/artworks"
    },
  },

  methods: {
    onCanceledEdit(editedArtwork) {
      this.$router.push(this.referrer)
    },
    onCanceledNew(editedArtwork) {
      this.$store.dispatch("cms/artworks/deleteArtwork", editedArtwork).then(() => {
        this.$router.push(this.referrer)
      })
    },
  },
}
</script>
