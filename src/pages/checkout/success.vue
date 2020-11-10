<template>
  <div>
    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li><nuxt-link to="/">Home</nuxt-link></li>
          <li>Your Order</li>
        </ul>
      </div>
    </div>
    <!-- Start Receipt Area -->
    <section>
      <p>
        Checkout Success!
      </p>
      <p>Order details: {{ orderResult }}</p>
      <p>Artwork details: {{ artwork }}</p>
    </section>
  </div>
</template>

<script>
import mapGetters from "vuex"

export default {
  computed: {
    ...mapGetters("user", ["orderResult"]),
    artwork() {
      return this.orderResult.artwork
    },
  },
}
</script>

<style lang="scss" scoped></style>
