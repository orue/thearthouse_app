<template>
  <section class="contact-area ptb-60">
    <div class="container">
      <div class="row">
        <div class="ptb-60 col">
          <h4>Order Details</h4>
        </div>
      </div>
      <div class="col-md-12 order-md-2 mb-4">
        <ul class="list-group mb-3 sticky-top">
          <li class="list-group-item d-flex lh-condensed">
            <b-img :src="artwork.thumbUrl" thumbnail rounded="0" />
            <div class="mt-5 pt-5 pl-4">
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
      </div>
    </div>
  </section>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  name: "OrderDetail",
  props: {
    order: { type: Object, required: true },
  },
  computed: {
    artwork() {
      return this.order.artwork || {}
    },
  },
}
</script>
