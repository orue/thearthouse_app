<template>
  <PressForm :press="pressItem" :title="'Edit Press Item'" @submit="onSubmitted" />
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
  methods: {
    onSubmitted(editedPressItem) {
      this.$store.dispatch("cms/press/editPressItem", editedPressItem).then(() => {
        this.$router.push("/cms/press")
      })
    },
  },
}
</script>
