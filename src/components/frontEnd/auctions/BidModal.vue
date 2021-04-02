<template>
  <div>
    <div class="item">
      <b-button block class="btn btn-warning rounded-0 text-white" @click="showModal">
        <span>Place Bid</span>
      </b-button>
    </div>

    <b-modal id="bid-modal" ok-title="Place Bid" hide-backdrop content-class="shadow" title="Place a Bid" @ok="placeBid">
      <span v-show="currentBidAmount">Current bid: ${{ currentBidAmount }}</span>
      <b-form-input v-model="newBid" class="mt-3" :placeholder="minimumBidPlaceholderText" type="number" />
      <hr />
      <div class="form-group col-md-12 order-md-1">
        <label for="card">Credit or debit card</label>
        <div id="card" ref="card" class="form-control credit-card text-center" />
        <div id="card-errors" role="alert">&nbsp;</div>
        <StripeCC ref="StripeCC" v-model="card" div-id="card" error-div-id="card-errors" />
      </div>
      <hr />
      <a target="_blank" href="/policies/TermsOfUse" class="text-primary">
        <span>By placing a bid you are agreeing to the terms of use.</span>
      </a>
    </b-modal>
  </div>
</template>

<script>
import { mapGetters } from "vuex"
import { required } from "vuelidate/lib/validators"
import StripeCC from "@/components/frontEnd/orders/StripeCC"

export default {
  name: "BidModal",
  components: { StripeCC },
  props: {
    artwork: { type: Object, required: true },
    bid: {
      type: Number,
      required: false,
      default() {
        return undefined
      },
    },
    currentBidAmount: { type: Number, required: true },
  },
  data() {
    return {
      card: {},
      newBid: this.bid,
    }
  },
  validations: {
    newBid: { required },
  },
  computed: {
    ...mapGetters("resources", ["termsOfUse"]),
    minimumBid() {
      return this.currentBidAmount ? this.currentBidAmount + 1 : this.artwork.startingBid
    },
    minimumBidPlaceholderText() {
      return `Enter $${this.minimumBid} or higher`
    },
  },
  watch: {
    bid() {
      this.newBid = this.bid
    },
  },
  methods: {
    showModal() {
      this.$bvModal.show("bid-modal")
    },
    placeBid(bvModalEvt) {
      if (document.getElementById("card-errors").textContent !== "") {
        this.$snotify.error("Please complete required payment information.")
        bvModalEvt.preventDefault()
      } else if (this.$v.$invalid) {
        this.$snotify.error("Please complete required bid information.")
        bvModalEvt.preventDefault()
      } else if (this.newBid < this.minimumBid) {
        this.$snotify.error(`Please ${this.minimumBidPlaceholderText}.`)
        bvModalEvt.preventDefault()
      } else {
        debugger
        this.$emit("placeBid", { bid: this.newBid })
      }
    },
  },
}
</script>
<style lang="scss">
.section-title h2 .dot {
  border: 1px solid #df8023;
}
.section-title h2 .dot::before {
  // background: #222222;
  background: #df8023;
}
</style>
