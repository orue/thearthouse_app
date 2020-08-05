<template>
  <ExhibitionForm :exhibition="exhibition" :title="'Edit Exhibition'" @submit="onSubmitted" @cancel="onCanceled" />
</template>

<script>
import { mapGetters } from "vuex"
import ExhibitionForm from "@/components/cms/exhibitions/ExhibitionForm"

export default {
  layout: "dashboard",
  components: { ExhibitionForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/exhibitions/fetchExhibitionById", params.slug)
    await store.dispatch("cms/exhibitions/fetchAllArtworkData")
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
    onCanceled() {
      this.$router.push("/cms/exhibitions")
    },
  },
}
</script>
