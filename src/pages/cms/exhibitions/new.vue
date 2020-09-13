<template>
  <ExhibitionForm
    :exhibition="exhibition"
    :title="'New Exhibition'"
    :cancel-button="'cancelNew'"
    @cancelEdit="onCanceledEdit"
    @cancelNew="onCanceledNew"
  />
</template>

<script>
import { mapGetters } from "vuex"
import ExhibitionForm from "@/components/cms/exhibitions/ExhibitionForm"

export default {
  layout: "dashboard",

  components: { ExhibitionForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/exhibitions/addExhibition", {})
  },

  computed: {
    ...mapGetters({
      exhibition: "cms/exhibitions/getExhibition",
    }),
  },
  methods: {
    onCanceledEdit(editedExhibition) {
      this.$router.push("/cms/exhibitions")
    },
    async onCanceledNew(editedExhibition) {
      await this.$store.dispatch("cms/exhibitions/deleteExhibition", editedExhibition)
      this.$router.push("/cms/exhibitions")
    },
  },
}
</script>
