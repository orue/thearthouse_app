<template>
  <div>
    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li><nuxt-link to="/">Home</nuxt-link></li>
          <li>Order details</li>
        </ul>
      </div>
    </div>
    <!-- Start Receipt Area -->
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> Thank you. Your order has been received</h2>
        </div>
        <p>Order details: {{ order }}</p>
        <p>Artwork details: {{ artwork }}</p>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  name: "Receipt",
  computed: {
    ...mapGetters("orders", ["order"]),
    artwork() {
      return this.order.artwork
    },
  },
  async mounted() {
    await this.$store.dispatch("orders/fetchCompletedOrder")
  },
  head() {
    return {
      title: `Order Receipt - The Art House Gallery`,
    }
  },
}
</script>

<style lang="scss" scoped></style>
