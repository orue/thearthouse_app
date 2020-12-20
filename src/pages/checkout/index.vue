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
              <span>Returning customer? <nuxt-link to="/login" class="text-primary">Click here to login</nuxt-link></span>
            </div>
          </div>
        </div>
        <div class="row">
          <div ref="rightSummary" class="col-md-4 order-md-2 mb-4">
            <ul class="list-group mb-3 sticky-top">
              <li class="list-group-item d-flex justify-content-center lh-condensed">
                <b-img :src="artwork.thumbUrl" thumbnail rounded="0" />
                <div class="mt-2 pl-2">
                  <h5 class="my-2 text-left text-primary">{{ artwork.title }}</h5>
                  <h6 class="text-muted text-left">{{ artwork.artistName }}</h6>
                  <button size="sm" class="btn text-primary text-capitalize bottom p-3" @click="emptyCart">
                    <i class="ti-trash" />Remove
                  </button>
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
              <div v-show="addSalesTax">
                <li class="list-group-item d-flex justify-content-between lh-condensed">
                  <div>
                    <h6 class="my-0">Tax</h6>
                    <small class="text-muted">Michigan Residents add a 6% tax</small>
                  </div>
                  <span class="text-muted">{{ (order.totalPrice * 0.06) | formatCurrency }}</span>
                </li>
              </div>
              <!-- <li class="list-group-item d-flex justify-content-between bg-light">
                <div class="text-primary">
                  <h6 class="my-0">Promo code</h6>
                  <small>&nbsp;</small>
                </div>
                <span class="text-primary">{{ promoCodeDiscount | formatCurrency }}</span>
              </li> -->
              <li class="list-group-item d-flex justify-content-between">
                <span>Total (USD)</span>
                <strong>{{ totalPriceWithTax | formatCurrency }}</strong>
              </li>
            </ul>
            <!-- <form class="card p-2">
              <div class="input-group">
                <input type="text" class="form-control" placeholder="Promo code" />
                <div class="input-group-append">
                  <button type="submit" class="btn btn-secondary">Redeem</button>
                </div>
              </div>
            </form> -->
          </div>

          <!-- Checkout form -->
          <div ref="checkoutWizardDiv" class="col-md-8 order-md-1">
            <form-wizard
              ref="checkoutFormWizard"
              color="var(--primary)"
              title="Checkout"
              subtitle=""
              next-button-text="Continue"
              finish-button-text="Submit Order"
              :start-index="2"
              @on-complete="submitPayment"
            >
              <tab-content title="Shipping" icon="ti-truck" :before-change="checkShippingAddress">
                <div class="tabs-style">
                  <Address v-model="shippingAddress" title="Shipping Information" />
                </div>
              </tab-content>
              <tab-content title="Billing" icon="ti-credit-card" :before-change="checkBilling">
                <div class="tabs-style">
                  <h4 class="mb-3">Payment Information</h4>
                  <!-- <div ref="card" class="d-block my-3 form-control" /> -->

                  <div class="form-group col-md-12 order-md-1">
                    <label for="card">Credit or debit card</label>
                    <div id="card" ref="card" class="form-control credit-card text-center" />
                    <div id="card-errors" role="alert">&nbsp;</div>
                  </div>

                  <Email v-model="email" />
                  <client-only>
                    <div class="form-group col-md-12 order-md-1">
                      <vue-phone-number-input v-model="tempPhone" @update="phoneNumber = $event" />
                    </div>
                  </client-only>
                  <div class="form-check col-md-12 pl-5 my-4">
                    <input
                      id="sameAddress"
                      v-model="sameAddress"
                      type="checkbox"
                      class="form-check-input"
                      @change="toggleSameAddress"
                    />
                    <label for="sameAddress">Billing and Shipping address are the same.</label>
                  </div>
                  <Address
                    v-show="!sameAddress"
                    :key="billingAddress.address1"
                    v-model="billingAddress"
                    :disabled="sameAddress"
                    title="Billing Address"
                  />
                </div>
              </tab-content>
              <tab-content title="Review" icon="ti-check-box" :before-change="checkReview">
                <div ref="reviewDiv" class="tabs-style">
                  <h4 class="mb-3">Review Order</h4>
                  <div class="row">
                    <div class="col-md-4">
                      <h5 class="mb-3 text-primary">Shipping To:</h5>
                    </div>
                    <div class="col-md-8 pb-3">
                      <h6>
                        {{ fullName }}
                      </h6>
                      <p class="text-muted">{{ shippingAddress.address1 }}</p>
                      <p v-show="shippingAddress.address2" class="text-muted">{{ shippingAddress.address2 }}</p>
                      <p class="text-muted">{{ location }}</p>
                      <p class="text-muted">{{ shippingAddress.selectedCountry }}</p>
                    </div>
                    <div class="form-check col-md-12 pl-5 mt-5">
                      <b-form-checkbox id="agreement" v-model="agreeToTerms" variant="warning">
                        <div class="row">
                          <span class="pl-3 mt-1">I agree to the</span>
                          <a href="#" class="pl-1 mt-1 text-primary" @click="$bvModal.show('terms-modal')">
                            Terms of Use and Return Policy.
                          </a>
                        </div>
                      </b-form-checkbox>
                      <b-modal
                        id="terms-modal"
                        button-size="sm"
                        size="lg"
                        hide-backdrop
                        ok-only
                        class="modal-lg"
                        content-class="shadow"
                        title="Terms of Use and Return Policy"
                      >
                        <CKViewer :html-content="termsOfUseText" />
                      </b-modal>
                    </div>
                    <!-- <div class="form-check col-md-12 pl-5 mt-1">
                      <b-form-checkbox id="agreement" v-model="agreeToTerms" variant="warning">
                        <div class="row">
                          <span class="pl-3 mt-1">I agree to the</span>
                          <a href="#" class="pl-1 mt-1 text-primary" @click="$bvModal.show('return-modal')">
                            Return Policy.
                          </a>
                        </div>
                      </b-form-checkbox>
                      <b-modal
                        id="return-modal"
                        button-size="sm"
                        size="lg"
                        hide-backdrop
                        ok-only
                        class="modal-lg"
                        content-class="shadow"
                        title="Return Policy"
                      >
                        <CKViewer :html-content="termsOfUse" />
                      </b-modal>
                    </div> -->
                    <!-- <div class="form-check col-md-12 pl-5">
                      <input id="newsletter" type="checkbox" class="form-check-input" />
                      <label for="newsletter">Sign up for our newsletter</label>
                    </div> -->
                  </div>
                </div>
              </tab-content>
              <!-- <tab-content title="Confirmation">
                Order Receipt: {{ order.id }}
                <p>{{ order }}</p>
              </tab-content> -->
              <button
                ref="finishButton"
                slot="finish"
                type="button"
                class="wizard-btn"
                style="background-color: var(--primary); border-color: var(--primary); color: white;"
              >
                Submit Order
              </button>
            </form-wizard>
          </div>
          <!-- End checkout form -->
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"
import moments from "@/mixins/moments"
import IsEmptyObject from "@/mixins/IsEmptyObject"
import Address from "@/components/UI/Address"
import Email from "@/components/UI/Email"
import CKViewer from "@/components/UI/CKEditor/CKViewer"

export default {
  name: "Checkout",
  components: { Address, Email, CKViewer },
  data() {
    return {
      promoCodeDiscount: null,
      expired: null,
      card: null,
      cardError: null,
      order: {},
      email: "",
      shippingAddress: {},
      billingAddress: {},
      sameAddress: true,
      agreeToTerms: false,
      phoneNumber: {},
      tempPhone: "",
      checkingOut: false,
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return state.user ? state.user.user : {}
      },
    }),
    termsOfUse() {
      return this.$store.getters["cms/settings/termsOfUse"]
    },
    returnPolicy() {
      return this.$store.getters["cms/settings/returnPolicy"]
    },
    termsOfUseText() {
      return `<h4>TERMS OF USE</h4> ${this.termsOfUse} <h4>RETURN POLICY</h4> ${this.returnPolicy}`
    },
    userEmail() {
      return this.user.email || ""
    },
    fullName() {
      return `${this.shippingAddress.name}`
    },
    location() {
      return `${this.shippingAddress.city} ${this.shippingAddress.stateProvinceRegion} ${this.shippingAddress.postalCode}`
    },
    artwork() {
      return this.order.artwork || {}
    },
    loggedIn() {
      return this.user.anonymous !== true
    },
    paymentIntentSecret() {
      return this.order.paymentIntentSecret || ""
    },
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) return this.$nuxt.context.from.fullPath
      else return "/artists"
    },
    phone() {
      // available attributes for phone:
      // nationalNumber, formatInternational, formatNational, e164, uri, formattedNumber
      return this.phoneNumber.formattedNumber || ""
    },
    addSalesTax() {
      if (this.shippingAddress && this.shippingAddress.stateProvinceRegion) {
        const stateProvinceRegion = this.shippingAddress.stateProvinceRegion
        const state = stateProvinceRegion.toLowerCase().trim()
        return state === "mi" || state === "michigan"
      } else return false
    },
    totalPriceWithTax() {
      if (this.order && this.order.totalPrice) {
        if (this.addSalesTax) return this.order.totalPrice * 1.06
        else return this.order.totalPrice
      } else return 0
    },
  },
  async middleware({ store, redirect, params, query }) {
    if (query.id) {
      await store.dispatch("user/fetchOrder", query.id)
    } else if (IsEmptyObject(store.state.user)) {
      // order won't be populated on page refresh or direct link
      await store.dispatch("user/fetchCart")
    }
    const itemsInCart = store.getters["user/itemsInCart"]
    if (itemsInCart === 0) {
      return redirect("/")
    }
    await store.dispatch("cms/settings/fetchAll")
  },
  async mounted() {
    this.order = this.$store.state.user.order
    this.email = this.userEmail

    const elements = this.$stripe.elements()
    this.card = elements.create("card", {
      iconStyle: "solid",
      style: {
        base: {
          iconColor: "#df8023 ",
          fontSize: "16px",
          fontSmoothing: "antialiased",
          fontWeight: 300,
          fontFamily: "Roboto, sans-serif",
          lineHeight: "1.429",
          "::placeholder": {
            color: "#686868",
          },
        },
      },
    })
    this.card.on("change", function (event) {
      var displayError = document.getElementById("card-errors")
      if (event.error) {
        console.error(event.error.message)
        displayError.textContent = event.error.message
      } else {
        displayError.textContent = ""
      }
    })

    this.card.mount(this.$refs.card)
  },
  methods: {
    async emptyCart() {
      await this.$store.dispatch("user/emptyCart")
      this.$router.push("/")
    },
    checkShippingAddress() {
      try {
        if (!this.shippingAddress.isValid) {
          this.$snotify.error("Please complete required address fields.")
          return false
        }
        if (this.sameAddress) this.billingAddress = { ...this.shippingAddress }
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    checkBilling() {
      try {
        if (document.getElementById("card-errors").textContent !== "") {
          this.$snotify.error("Please complete required payment information.")
          return false
        }
        if (!this.billingAddress.isValid) {
          this.$snotify.error("Please complete billing address fields.")
          return false
        }
        if (this.phoneNumber.isValid === false) {
          this.$snotify.error("Please provide a phone number.")
          return false
        }
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    checkReview() {
      try {
        if (!this.agreeToTerms) {
          this.$snotify.error("Please agree to the terms of use before continuing.")
          return false
        }
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },

    toggleSameAddress() {
      if (this.sameAddress) {
        this.billingAddress = { ...this.shippingAddress }
      } else {
        this.billingAddress = {}
      }
    },
    cancelCheckout() {
      this.$router.push(this.referrer)
    },
    submitPayment() {
      this.checkingOut = true
      this.$refs.checkoutWizardDiv.style.opacity = 0.25
      this.$refs.checkoutWizardDiv.style.cursor = "not-allowed"
      this.$refs.reviewDiv.style.cursor = "not-allowed"
      this.$refs.rightSummary.style.opacity = 0.25
      this.$refs.finishButton.disabled = true

      const self = this
      this.$stripe
        .confirmCardPayment(this.paymentIntentSecret, {
          payment_method: {
            card: this.card,
            billing_details: {
              name: `${this.billingAddress.name}`,
              email: this.email,
              address: {
                line1: this.billingAddress.address1,
                line2: this.billingAddress.address2,
                city: this.billingAddress.city,
                country: this.billingAddress.selectedCountry,
                postal_code: this.billingAddress.postalCode,
                state: this.billingAddress.stateProvinceRegion,
              },
            },
          },
          shipping: {
            address: {
              line1: this.shippingAddress.address1,
              line2: this.shippingAddress.address2,
              city: this.shippingAddress.city,
              country: this.shippingAddress.selectedCountry,
              postal_code: this.shippingAddress.postalCode,
              state: this.shippingAddress.stateProvinceRegion,
            },
            name: `${this.shippingAddress.name}`,
            phone: this.phone,
          },
          receipt_email: this.email,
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
                .dispatch("user/completeOrder", {
                  stripeResult: result,
                  order: self.order,
                  shippingAddress: self.shippingAddress,
                  billingAddress: self.billingAddress,
                  phone: self.phone,
                  email: self.email,
                })
                .then((completedOrder) => {
                  self.$store.dispatch("user/emptyCart")
                  self.$router.push(`/checkout/success?orderId=${self.order.id}`)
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
        .catch((error) => {
          console.error({ error })
          self.$snotify.error(error)
        })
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
