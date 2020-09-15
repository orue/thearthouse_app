<template>
  <ExhibitionForm :exhibition="exhibition" :title="'Edit Exhibition'" @cancelEdit="onCanceled" />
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
    onCanceled() {
      this.$router.push("/cms/exhibitions")
    },
  },
}
</script>
