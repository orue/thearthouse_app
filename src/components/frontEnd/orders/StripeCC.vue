<template>
  <div />
</template>

<script>
import StripeHelper from "@/mixins/StripeHelper.js"

export default {
  name: "StripeCC",
  data() {
    return {
      card: null,
      cardError: null,
    }
  },
  methods: {
    MountCard(ref) {
      const elements = this.$stripe.elements()
      this.card = StripeHelper.InitializeCard(this.$stripe)
      this.card.mount(ref)
    },
  },
}
</script>

<style lang="scss" scoped>
#overlay {
  opacity: 0.2;
}

.tabs-style {
  min-height: 450px;
}
.bottom {
  position: absolute;
  bottom: 0;
  right: 0;
}

.circle-loader {
  width: 120px;
  height: 120px;
  border-radius: 100%;
  position: relative;
  margin: 0 auto;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
