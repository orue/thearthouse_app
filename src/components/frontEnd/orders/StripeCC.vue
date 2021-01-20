<template>
  <div />
</template>

<script>
import StripeHelper from "@/mixins/StripeHelper.js"

export default {
  name: "StripeCC",
  props: {
    divId: { type: String, required: true },
    errorDivId: { type: String, required: true },
  },
  data() {
    return {
      card: null,
      cardError: null,
    }
  },
  methods: {
    MountCard(ref) {
      const elements = this.$stripe.elements()
      this.card = StripeHelper.InitializeCard(this.$stripe, this.errorDivId)
      this.card.mount(ref)
    },
  },
}
</script>
