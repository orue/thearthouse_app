<template>
  <div>
    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li><nuxt-link to="/">Home</nuxt-link></li>
          <li>Checkout</li>
        </ul>
      </div>
    </div>
    <!-- Start Checkout Area -->
    <section class="checkout-area ptb-60">
      <div class="container">
        <div v-show="!loggedIn" class="row">
          <div class="col-lg-12 col-ms-12">
            <div class="user-actions">
              <i class="fas fa-sign-in-alt" />
              <span>Returning customer? <nuxt-link to="/login">Click here to login</nuxt-link></span>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-4 order-md-2 mb-4">
            <ul class="list-group mb-3 sticky-top">
              <li class="list-group-item d-flex justify-content-center lh-condensed">
                <div>
                  <b-img :src="artwork.thumbUrl" thumbnail rounded="0" />
                  <h4 class="my-1 text-center">{{ artwork.title }}</h4>
                  <h6 class="text-muted text-center">{{ artwork.artistName }}</h6>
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
              <!-- <li class="list-group-item d-flex justify-content-between lh-condensed">
                <div>
                  <h6 class="my-0">Tax</h6>
                  <small class="text-muted">Tax description</small>
                </div>
                <span class="text-muted">$5</span>
              </li> -->
              <li class="list-group-item d-flex justify-content-between bg-light">
                <div class="text-primary">
                  <h6 class="my-0">Promo code</h6>
                  <small>&nbsp;</small>
                </div>
                <span class="text-primary">{{ promoCodeDiscount | formatCurrency }}</span>
              </li>
              <li class="list-group-item d-flex justify-content-between">
                <span>Total (USD)</span>
                <strong>{{ order.totalPrice | formatCurrency }}</strong>
              </li>
            </ul>
            <form class="card p-2">
              <div class="input-group">
                <input type="text" class="form-control" placeholder="Promo code" />
                <div class="input-group-append">
                  <button type="submit" class="btn btn-secondary">Redeem</button>
                </div>
              </div>
            </form>
          </div>
          <!-- Checkou form -->
          <div class="col-md-8 order-md-1">
            <form-wizard color="var(--primary)" title="Checkout" subtitle="">
              <tab-content title="Shipping" icon="ti-truck">
                <Address v-model="shippingAddress" title="Shipping Address" />
              </tab-content>
              <tab-content title="Billing" icon="ti-credit-card">
                <Address v-model="billingAddress" title="Billing Address" />
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="cc-name">Name on card</label>
                    <input id="cc-name" type="text" class="form-control" placeholder="" required="" />
                    <small class="text-muted">Full name as displayed on card</small>
                    <div class="invalid-feedback">Name on card is required</div>
                  </div>
                </div>
                <div ref="card" class="mb-4" />
              </tab-content>
              <tab-content title="Review" icon="ti-check-box">
                Review
              </tab-content>
              <tab-content title="Confirmation">
                Order Receipt: {{ order.id }}
                <p>{{ order }}</p>
              </tab-content>
            </form-wizard>
          </div>
          <!-- End checkou form -->
        </div>
      </div>
    </section>

    <div>Order: {{ order.id }}</div>
    <div>Artwork: {{ order.artworkUrl }}</div>
    <div>User: {{ order.userId }}</div>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"
import moments from "@/mixins/moments"
import IsEmptyObject from "@/mixins/IsEmptyObject"
import Address from "@/components/UI/Address"
const countryData = require("@/assets/countries.json")

export default {
  name: "Checkout",
  components: { Address },
  data() {
    return {
      promoCodeDiscount: null,
      expired: null,
      card: null,
      countries: countryData,
      orderResult: null,
      shippingAddress: {},
      billingAddress: {},
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return state.user ? state.user.user : {}
      },
      order: (state) => {
        return state.user.order || {}
      },
    }),
    artwork() {
      return this.order.artwork || {}
    },
    loggedIn() {
      return this.user.id !== undefined
    },
    paymentIntentSecret() {
      return this.order.paymentIntentSecret || ""
    },
    expirationDate() {
      return moments.ToDateTimeMoment(this.order.dateExpired, "YYYY-MM-DDTHH:mm:ss.sssZ")
    },
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) return this.$nuxt.context.from.fullPath
      else return "/artists"
    },
  },
  async middleware({ store, redirect, params }) {
    if (IsEmptyObject(store.state.user)) {
      // order won't be populated on page refresh or direct link
      await store.dispatch("user/fetchCart")
    }
  },
  async mounted() {
    const elements = this.$stripe.elements()
    this.card = elements.create("card", { value: { postalCode: "94110" } })
    this.card.mount(this.$refs.card)
  },
  methods: {
    cancelCheckout() {
      this.$router.push(this.referrer)
    },
    submitPayment() {
      const self = this
      this.$stripe
        .confirmCardPayment(this.paymentIntentSecret, {
          payment_method: {
            card: this.card,
            billing_details: {
              name: "Testing 123",
            },
          },
        })
        .then(function (result) {
          if (result.error) {
            // Show error to your customer (e.g., insufficient funds)
            console.error(result.error.message)
            self.$snotify.error(result.error.message)
          } else {
            // The payment has been processed!
            if (result.paymentIntent.status === "succeeded") {
              self.$store
                .dispatch("user/completeOrder", { stripeResult: result, order: self.order })
                .then((orderResult) => {
                  self.orderResult = orderResult
                })
                .catch((error) => {
                  console.error({ error })
                  self.$snotify.error(error)
                })
              // Show a success message to your customer
              // There's a risk of the customer closing the window before callback
              // execution. Set up a webhook or plugin to listen for the
              // payment_intent.succeeded event that handles any business critical
              // post-payment actions.
            }
          }
        })
    },
  },
}
</script>

<style lang="scss" scoped></style>
