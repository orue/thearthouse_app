<template>
  <ExhibitionForm :exhibition="exhibition" :title="'New Exhibition'" @cancel="onCanceled" />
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
    onCanceled(editedExhibition) {
      this.$store.dispatch("cms/exhibitions/deleteExhibition", editedExhibition).then(() => {
        this.$router.push("/cms/exhibitions")
      })
    },
  },
}
</script>
