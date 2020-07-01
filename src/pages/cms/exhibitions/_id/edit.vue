<template>
  <ExhibitionForm :exhibition="exhibition" @submit="onSubmitted" />
</template>

<script>
import { mapGetters } from "vuex"
import ExhibitionForm from "@/components/cms/exhibitions/ExhibitionForm"

export default {
  layout: "dashboard",
  components: { ExhibitionForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/exhibitions/fetchExhibitionById", params.id)
    await store.dispatch("cms/artworks/fetchArtworks")
    await store.dispatch("cms/artists/fetchArtists")
  },

  computed: {
    ...mapGetters({
      exhibition: "cms/exhibitions/getExhibition",
    }),
  },
  methods: {
    onSubmitted(editedExhibition) {
      this.$store.dispatch("cms/exhibitions/editExhibition", editedExhibition).then(() => {
        this.$router.push("/cms/exhibitions")
      })
    },
  },
}
</script>
