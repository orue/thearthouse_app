<template>
  <div />
</template>

<script>
import StripeHelper from "@/mixins/StripeHelper.js"

export default {
  name: "StripeCC",
  props: {
    value: { type: Object, required: true },
    divId: { type: String, required: true },
    errorDivId: { type: String, required: true },
  },
  data() {
    return {
      card: null,
      cardError: null,
    }
  },
  watch: {
    card() {
      this.$emit("input", this.card)
    },
  },
  mounted() {
    this.MountCard()
  },
  methods: {
    MountCard() {
      const elements = this.$stripe.elements()
      this.card = StripeHelper.InitializeCard(this.$stripe, this.errorDivId)
      this.card.mount(`#${this.divId}`)
    },
  },
}
</script>
