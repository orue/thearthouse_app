<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Checkout', url: '' }]" />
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
                  <button
                    v-if="allowEmptyCart"
                    size="sm"
                    class="btn text-primary text-capitalize bottom p-3"
                    @click="emptyCart"
                  >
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
              @on-complete="submitPayment"
            >
              <tab-content title="Shipping" icon="ti-truck" :before-change="checkShippingAddress">
                <div class="tabs-style">
                  <Address
                    :key="shippingAddress.key"
                    v-model="shippingAddress"
                    :initial-value="shippingAddress"
                    title="Shipping Information"
                    @AddressValid="SetShippingAddressValid"
                  />
                </div>
              </tab-content>
              <tab-content title="Billing" icon="ti-credit-card" :before-change="checkBilling">
                <div class="tabs-style">
                  <h4 class="mb-3">Payment Information</h4>

                  <div class="form-group col-md-12 order-md-1">
                    <label for="card">Credit or debit card</label>
                    <div id="card" ref="card" class="form-control credit-card text-center" />
                    <div id="card-errors" role="alert">&nbsp;</div>
                    <StripeCC ref="StripeCC" v-model="card" div-id="card" error-div-id="card-errors" />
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
                    :key="billingAddress.key"
                    v-model="billingAddress"
                    :initial-value="billingAddress"
                    :disabled="sameAddress"
                    title="Billing Address"
                    @AddressValid="SetBillingAddressValid"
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
                          <a href="#" class="pl-1 mt-1 text-primary" @click="$bvModal.show('text-modal')">
                            Return Policy and Terms of Use.
                          </a>
                        </div>
                      </b-form-checkbox>
                      <TextModal :html-content="termsOfUseText" title="Return Policy and Terms of Use" />
                    </div>
                    <div v-show="showSubscribeBox" class="form-check col-md-12 pl-5 mt-5">
                      <b-form-checkbox id="signup" v-model="subscribeToMailingList" variant="warning">
                        <div class="row">
                          <span class="pl-3 mt-1">Join our mailing list</span>
                        </div>
                      </b-form-checkbox>
                    </div>
                  </div>
                </div>
              </tab-content>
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
import { mapState } from "vuex"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import IsEmptyObject from "@/mixins/IsEmptyObject"
import Address from "@/components/UI/Address"
import Email from "@/components/UI/Email"
import TextModal from "@/components/UI/TextModal"
import StripeCC from "@/components/frontEnd/orders/StripeCC"
import Messages from "@/mixins/Messages"
import MailChimp from "@/mixins/MailChimp"

export default {
  name: "Checkout",
  components: { Address, Email, TextModal, BreadCrumbs, StripeCC },
  data() {
    return {
      promoCodeDiscount: null,
      expired: null,
      cardError: null,
      card: {},
      order: {},
      email: "",
      shippingAddress: {
        key: 1,
        name: "",
        address1: "",
        address2: "",
        city: "",
        selectedCountry: "",
        stateProvinceRegion: "",
        postalCode: "",
      },
      shippingAddressValid: false,
      billingAddress: {
        key: 1,
        name: "",
        address1: "",
        address2: "",
        city: "",
        selectedCountry: "",
        stateProvinceRegion: "",
        postalCode: "",
      },
      billingAddressValid: false,
      sameAddress: true,
      agreeToTerms: false,
      phoneNumber: {},
      tempPhone: "",
      checkingOut: false,
      subscribeToMailingList: true,
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return state.user ? state.user.user : {}
      },
    }),
    showSubscribeBox() {
      return this.user.email && this.user.isSubscribed != true
    },
    termsOfUse() {
      return this.$store.getters["cms/settings/termsOfUse"]
    },
    returnPolicy() {
      return this.$store.getters["cms/settings/returnPolicy"]
    },
    termsOfUseText() {
      return `<h4>RETURN POLICY</h4> ${this.returnPolicy}<h4>TERMS OF USE</h4> ${this.termsOfUse} `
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
    allowEmptyCart() {
      return this.order.auctionId === undefined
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
    if (query.orderId) {
      await store.dispatch("user/fetchOrder", query.orderId)
    } else if (IsEmptyObject(store.state.user)) {
      // order won't be populated on page refresh or direct link
      await store.dispatch("user/fetchCart")
    }
    const itemsInCart = store.getters["user/itemsInCart"]
    if (itemsInCart === 0) {
      const order = store.getters["user/order"]
      if (order === undefined) {
        return redirect("/")
      }
    }
    await store.dispatch("cms/settings/fetchAll")
  },
  watch: {
    user() {
      this.checkOrderUser()
    },
    order() {
      this.checkOrderUser()
    },
  },
  async mounted() {
    this.order = this.$store.state.user.order
    this.email = this.userEmail
    if (this.user && this.user.address) this.shippingAddress = { ...this.user.address, key: this.user.address.address1 || 1 }
  },
  methods: {
    checkOrderUser() {
      if (this.order && this.user) {
        const orderUserId = this.order.userId
        const loggedInUserId = this.user.id
        if (orderUserId !== loggedInUserId) {
          Messages.LogMessage(
            this.$axios,
            "Unexpected UserId in checkout",
            { orderUserId, loggedInUserId, order: this.order, user: this.user, route: this.$route },
            true
          )
          // this.$router.push("/")
        }
      }
    },
    async emptyCart() {
      await this.$store.dispatch("user/emptyCart")
      this.$router.push("/")
    },
    async countryChanged(newCountry) {
      const payload = {
        orderId: this.order.id,
        artwork: this.artwork,
        shippingMethod: newCountry === "US" ? "domesticShipping" : "internationalShipping",
      }
      await this.$store.dispatch("user/updateShippingMethod", payload)
    },
    SetShippingAddressValid(newValue) {
      this.shippingAddressValid = newValue
    },
    SetBillingAddressValid(newValue) {
      this.billingAddressValid = newValue
    },
    checkShippingAddress() {
      try {
        if (!this.shippingAddressValid) {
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
        if (!this.billingAddressValid) {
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
      //   console.log("before", {
      //     sameAddress: this.sameAddress,
      //     billingAddress: this.billingAddress,
      //     shippingAddress: this.shippingAddress,
      //   })
      //   debugger
      if (this.sameAddress) {
        this.billingAddress = { ...this.shippingAddress }
      } else {
        this.billingAddress = {
          key: this.billingAddress.key ? this.billingAddress.key + 1 : 1,
          name: "",
          address1: "",
          address2: "",
          city: "",
          selectedCountry: "",
          stateProvinceRegion: "",
          postalCode: "",
        }
      }
      //   console.log("after", {
      //     sameAddress: this.sameAddress,
      //     billingAddress: this.billingAddress,
      //     shippingAddress: this.shippingAddress,
      //   })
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
      this.subscribe()
    },
    subscribe() {
      if (this.showSubscribeBox == true) {
        if (this.subscribeToMailingList == true) {
          MailChimp.subscribe(this.$axios, this.email).catch((error) => {
            Messages.LogError(this.$axios, "mailchimp subscribe error", error, {
              email: this.email,
            })
          })
        }
      }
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
