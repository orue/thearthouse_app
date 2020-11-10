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
          <div class="col-md-8 order-md-1">
            <h4 class="mb-3">Shipping</h4>
            <form class="needs-validation" novalidate="" @submit.prevent="cancelCheckout">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="firstName">First name</label>
                  <input id="firstName" type="text" class="form-control" placeholder="" value="" required="" />
                  <div class="invalid-feedback">Valid first name is required.</div>
                </div>
                <div class="col-md-6 mb-3">
                  <label for="lastName">Last name</label>
                  <input id="lastName" type="text" class="form-control" placeholder="" value="" required="" />
                  <div class="invalid-feedback">Valid last name is required.</div>
                </div>
              </div>
              <div class="mb-3">
                <label for="email">Email</label>
                <input id="email" type="email" class="form-control" placeholder="you@example.com" />
                <div class="invalid-feedback">Please enter a valid email address for shipping updates.</div>
              </div>
              <div class="mb-3">
                <label for="address">Address</label>
                <input id="address" type="text" class="form-control" placeholder="1234 Main St" required="" />
                <div class="invalid-feedback">Please enter your shipping address.</div>
              </div>
              <div class="mb-3">
                <label for="address2">Address 2 <span class="text-muted">(Optional)</span></label>
                <input id="address2" type="text" class="form-control" placeholder="Apartment or suite" />
              </div>
              <div class="row">
                <div class="col-md-5 mb-3">
                  <label for="country">Country</label>
                  <select id="country" class="custom-select d-block w-100" required="">
                    <option value="">Choose...</option>
                    <option>United States</option>
                  </select>
                  <div class="invalid-feedback">Please select a valid country.</div>
                </div>
                <div class="col-md-4 mb-3">
                  <label for="state">State, province, or region</label>
                  <input id="state" type="text" class="form-control" placeholder="" required="" />
                  <div class="invalid-feedback">Please provide a valid state.</div>
                </div>
                <div class="col-md-3 mb-3">
                  <label for="zip">Postal code</label>
                  <input id="zip" type="text" class="form-control" placeholder="" required="" />
                  <div class="invalid-feedback">Zip code required.</div>
                </div>
              </div>
              <hr class="mb-4" />
              <!-- <div class="custom-control custom-checkbox">
                <input id="same-address" type="checkbox" class="custom-control-input" />
                <label class="custom-control-label" for="same-address"
                  >Shipping address is the same as my billing address</label
                >
              </div>
              <div class="custom-control custom-checkbox">
                <input id="save-info" type="checkbox" class="custom-control-input" />
                <label class="custom-control-label" for="save-info">Save this information for next time</label>
              </div> -->
              <hr class="mb-4" />
              <h4 class="mb-3">Payment</h4>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="cc-name">Name on card</label>
                  <input id="cc-name" type="text" class="form-control" placeholder="" required="" />
                  <small class="text-muted">Full name as displayed on card</small>
                  <div class="invalid-feedback">Name on card is required</div>
                </div>
                <!-- <div class="col-md-6 mb-3">
                  <label for="cc-number">Credit card number</label>
                  <input id="cc-number" type="text" class="form-control" placeholder="" required="" />
                  <div class="invalid-feedback">Credit card number is required</div>
                </div>
              </div>
              <div class="row">
                <div class="col-md-3 mb-3">
                  <label for="cc-expiration">Expiration</label>
                  <input id="cc-expiration" type="text" class="form-control" placeholder="" required="" />
                  <div class="invalid-feedback">Expiration date required</div>
                </div>
                <div class="col-md-3 mb-3">
                  <label for="cc-cvv">CVV</label>
                  <input id="cc-cvv" type="text" class="form-control" placeholder="" required="" />
                  <div class="invalid-feedback">Security code required</div>
                </div> -->
              </div>
              <div ref="card" class="mb-4" />

              <hr class="mb-4" />
              <button class="btn btn-primary btn-lg btn-block" type="submit" @click="submitPayment">
                Continue
              </button>
              <button class="btn btn-primary btn-lg btn-block" type="submit" @click="cancelCheckout">
                Cancel
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
    <div>Order: {{ order.id }}</div>
    <div>Artwork: {{ order.artworkUrl }}</div>
    <div>User: {{ order.userId }}</div>
    <!-- <Timer :deadline="order.dateExpired" /> -->
  </div>
</template>

<script>
import Timer from "@/components/shared/Timer"
import { mapGetters, mapState } from "vuex"
import moments from "@/mixins/moments"
import IsEmptyObject from "@/mixins/IsEmptyObject"

export default {
  name: "Checkout",
  components: { Timer },
  data() {
    return {
      currentTime: null,
      deadline: null,
      speed: 1000,
      secondsToComplete: 300,
      promoCodeDiscount: null,
      expired: null,
      card: null,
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
                .then((_) => {
                  self.$router.push("/checkout/success")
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
