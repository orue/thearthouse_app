<template>
  <PressForm :press="pressItem" :title="'New Press Item'" @submit="onSubmitted" @cancel="onCanceled" />
</template>

<script>
import { mapGetters } from "vuex"
import PressForm from "@/components/cms/press/PressForm"

export default {
  layout: "dashboard",

  components: { PressForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/press/addPressItem", {})
  },

  computed: {
    ...mapGetters({
      pressItem: "cms/press/getPressItemBySlug",
    }),
  },
  methods: {
    onSubmitted(editedPressItem) {
      this.$store.dispatch("cms/press/editPressItem", editedPressItem).then(() => {
        this.$router.push("/cms/press")
      })
    },
    onCanceled(editedPressItem) {
      this.$store.dispatch("cms/press/deletePressItem", editedPressItem).then(() => {
        this.$router.push("/cms/press")
      })
    },
  },
}
</script>
