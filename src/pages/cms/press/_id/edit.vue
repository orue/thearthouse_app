<template>
  <PressForm :press="pressItem" />
</template>

<script>
import { mapGetters } from "vuex"
import PressForm from "@/components/cms/press/PressForm"

export default {
  layout: "dashboard",

  components: { PressForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/press/fetchPressItemById", { pressItem_id: params.id })
  },

  computed: {
    ...mapGetters({
      pressItem: "cms/press/getPressItemById",
    }),
  },
}
</script>
