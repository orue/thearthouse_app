<template>
  <PressForm :press="pressItem" :title="'Edit Press Item'" @submit="onSubmitted" @cancel="onCanceled" />
</template>

<script>
import { mapGetters } from "vuex"
import PressForm from "@/components/cms/press/PressForm"

export default {
  layout: "dashboard",

  components: { PressForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/press/fetchPressItemBySlug", { slug: params.slug })
  },

  computed: {
    ...mapGetters({
      pressItem: "cms/press/getPressItemBySlug",
    }),
  },
  methods: {
    onPressFormSubmitted(editedPressItem) {
      this.$store.dispatch("cms/press/editPressItem", editedPressItem).then(() => {
        this.$router.push("/cms/press")
      })
    },
    onCanceled(editedPressItem) {
      this.$router.push("/cms/press")
    },
  },
}
</script>
