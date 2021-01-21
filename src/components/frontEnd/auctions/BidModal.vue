<template>
  <div>
    <div class="item">
      <b-button block class="btn btn-warning rounded-0 text-white" @click="showModal">
        <span>Place Bid</span>
      </b-button>
    </div>

    <b-modal
      id="bid-modal"
      button-size="sm"
      size="sm"
      ok-title="Place Bid"
      hide-backdrop
      class="modal-sm"
      content-class="shadow"
      title="Place a Bid"
      @ok="placeBid"
    >
      <div class="container">
        <b-form-input v-model="newBid" :placeholder="minimumBidPlaceholderText" type="number" />

        place a bid mmmkay?
      </div>

      <div class="form-group col-md-12 order-md-1">
        <label for="card">Credit or debit card</label>
        <div id="card" ref="card" class="form-control credit-card text-center" />
        <div id="card-errors" role="alert">&nbsp;</div>
        <StripeCC ref="StripeCC" v-model="card" div-id="card" error-div-id="card-errors" />
      </div>
    </b-modal>
  </div>
</template>

<script>
import { mapGetters } from "vuex"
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
  computed: {
    ...mapGetters("resources", ["termsOfUse"]),
    minimumBid() {
      return this.currentBidAmount ? this.currentBidAmount + 1 : this.artwork.startingBid
    },
    minimumBidPlaceholderText() {
      return `Enter $${this.minimumBid} or higher`
    },
  },
  methods: {
    showModal() {
      this.$bvModal.show("bid-modal")
    },
    placeBid() {
      this.$emit("placeBid", this.newBid)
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
