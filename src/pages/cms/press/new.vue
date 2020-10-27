<template>
  <PressForm
    :press="pressItem"
    :title="'New Press Item'"
    :cancel-button="'cancelNew'"
    @cancelEdit="onCanceledEdit"
    @cancelNew="onCanceledNew"
  />
</template>

<script>
import { mapGetters } from "vuex"
import PressForm from "@/components/cms/press/PressForm"

export default {
  layout: "dashboard",

  components: { PressForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/press/addPressItem", { thumbUrl: "" })
  },

  computed: {
    ...mapGetters({
      pressItem: "cms/press/getPressItemBySlug",
    }),
  },
  methods: {
    onCanceledEdit(editedPressItem) {
      this.$router.push("/cms/press")
    },
    onCanceledNew(editedPressItem) {
      this.$store.dispatch("cms/press/deletePressItem", editedPressItem).then(() => {
        this.$router.push("/cms/press")
      })
    },
  },
}
</script>
