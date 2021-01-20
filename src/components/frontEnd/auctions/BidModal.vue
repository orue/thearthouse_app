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
        <b-form-input v-model="bid" :placeholder="minimumBidPlaceholderText" type="number" />

        place a bid mmmkay?
      </div>
    </b-modal>
  </div>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  name: "BidModal",
  components: {},
  props: {
    artwork: { type: Object, required: true },
    bid: { type: Number, required: true },
    currentBidAmount: { type: Number, required: true },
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
      this.$emit("placeBid")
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
