<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Checkout', url: '' }]" />
    <section class="checkout-area ptb-60">
      <div class="container">
        <div class="row">
          <div ref="checkoutWizardDiv" class="col-md-8 order-md-1">
            <div class="tabs-style">
              <h4 class="mb-3">Payment Information</h4>

              <div class="form-group col-md-12 order-md-1">
                <label for="card">Credit or debit card</label>
                <div id="card" ref="card" class="form-control credit-card text-center" />
                <div id="card-errors" role="alert">&nbsp;</div>
                <StripeCC ref="StripeCC" v-model="card" div-id="card" error-div-id="card-errors" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import moments from "@/mixins/moments"
import IsEmptyObject from "@/mixins/IsEmptyObject"
import Address from "@/components/UI/Address"
import Email from "@/components/UI/Email"
import StripeCC from "@/components/frontEnd/orders/StripeCC"
import TextModal from "@/components/UI/TextModal"

export default {
  name: "Checkout",
  components: { BreadCrumbs, StripeCC },
  data() {
    return {
      promoCodeDiscount: null,
      expired: null,
      card: {},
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
  // async mounted() {
  //   this.order = this.$store.state.user.order
  //   this.email = this.userEmail
  //   this.$refs.StripeCC.MountCard()
  // },
  methods: {
    async emptyCart() {
      await this.$store.dispatch("user/emptyCart")
      this.$router.push("/")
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
