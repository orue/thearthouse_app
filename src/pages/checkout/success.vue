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
          <h2><span class="dot" />Your order has been received</h2>
        </div>
        <div class="row">
          <div class="col-md-8">
            <table class="table">
              <thead>
                <tr>
                  <th scope="col">Order Number</th>
                  <th scope="col">Date</th>
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{{ order.id }}</td>
                  <td>{{ order.datePaid | formatDateTime }}</td>
                  <td>{{ order.totalPrice | formatCurrency }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="row">
          <div class="ptb-60 col">
            <h4>Order Details</h4>
          </div>
        </div>
        <div class="col-md-8 order-md-2 mb-4">
          <ul class="list-group mb-3 sticky-top">
            <li class="list-group-item d-flex lh-condensed">
              <b-img :src="artwork.thumbUrl" thumbnail rounded="0" />
              <div class="mt-2 pl-2">
                <h5 class="my-2 text-left text-primary">{{ artwork.title }}</h5>
                <h6 class="text-muted text-left">{{ artwork.artistName }}</h6>
              </div>
            </li>
            <li class="list-group-item d-flex justify-content-between lh-condensed">
              <div>
                <h6 class="my-0">Price</h6>
              </div>
              <span class="text-muted">{{ order.artworkPrice | formatCurrency }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between lh-condensed">
              <div>
                <h6 class="my-0">Shipping</h6>
              </div>
              <span class="text-muted">{{ order.shippingPrice | formatCurrency }}</span>
            </li>

            <!-- <li v-show="order.promoCodeDiscount" class="list-group-item d-flex justify-content-between bg-light">
              <div class="text-primary">
                <h6 class="my-0">Promo code</h6>
                <small>&nbsp;</small>
              </div>
              <span class="text-primary">{{ order.promoCodeDiscount | formatCurrency }}</span>
            </li> -->
            <li class="list-group-item d-flex justify-content-between">
              <span>Total (USD)</span>
              <strong>{{ order.totalPrice | formatCurrency }}</strong>
            </li>
          </ul>
          <!-- <p>Order details: {{ order }}</p>
        <p>Artwork details: {{ artwork }}</p> -->
        </div>
        <div class="row">
          <div class="ptb-60 col-md-12 text-center">
            <h4>Thanks You</h4>
          </div>
        </div>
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
      return this.order.artwork || {}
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
