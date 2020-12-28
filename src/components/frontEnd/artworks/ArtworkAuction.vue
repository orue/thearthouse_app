<template>
  <div>
    <client-only>
      <Timer :deadline="artwork.auction.eventEndDate" label-prefix="Time left:" @TimerExpired="AuctionExpired" />
      <div v-show="!expired">
        <div v-show="currentBid" class="new-price">Current bid: ${{ currentBid }}</div>
        <div v-if="allowBid" class="row">
          <div class="col-md-6 pt-4">
            <b-form-input v-model="bid" :placeholder="minimumBidPlaceholderText" type="number" />
          </div>

          <div class="buy-checkbox-btn col-md-6">
            <div class="item">
              <b-button block class="btn btn-warning rounded-0 text-white" @click="placeBid">
                <span>Place Bid</span>
              </b-button>
            </div>
          </div>
        </div>
        <div v-else class="row">
          <div class="col-md-12 pt-4">
            <p><nuxt-link to="/login"> Please sign in to place a bid </nuxt-link></p>
          </div>
        </div>
      </div>
      <div v-show="expired">
        <div v-show="currentBid" class="new-price">Final bid: ${{ currentBid }}</div>

        <div class="buy-checkbox-btn">
          <div class="item">
            <b-button block class="btn btn-warning rounded-0 text-white" disabled>
              <span>Auction has ended</span>
            </b-button>
          </div>
        </div>
      </div>
    </client-only>
  </div>
</template>

<script>
import moments from "@/mixins/moments"
import Timer from "@/components/shared/Timer"

export default {
  name: "ArtworkAuction",
  components: { Timer },
  props: {
    artwork: { type: Object, required: true },
    user: { type: Object, required: true },
    showBidHistory: { type: Boolean, required: false, default: false },
  },
  data: function () {
    return {
      bids: {},
      currentBidId: undefined,
      bid: undefined,
      expired: undefined,
    }
  },
  computed: {
    bidInfoUrl() {
      return `auctions/${this.artwork.auction.id}/artworks/${this.artwork.id}`
    },
    currentBid() {
      if (this.currentBidId) {
        return Number(this.bids[this.currentBidId].bid)
      } else return 0
    },
    minimumBid() {
      return this.currentBid ? this.currentBid + 1 : this.artwork.startingBid
    },
    minimumBidPlaceholderText() {
      return `Enter $${this.minimumBid}  or higher`
    },
    wonAuction() {
      return this.expired && this.user.id === this.currentBid.userId
    },
    allowBid() {
      return this.$store.state.auth.user && this.$store.state.auth.user.emailVerified === true
    },
  },
  async created() {
    const bidsUrl = this.bidInfoUrl + "/bids"
    this.$fireDb.ref(bidsUrl).on(
      "child_added",
      (snapshot, previousKey) => {
        this.bids[snapshot.key] = snapshot.val()
      },
      (error) => {
        console.error(error)
      }
    )

    const currentBidIdUrl = this.bidInfoUrl + "/currentBidId"
    this.$fireDb.ref(currentBidIdUrl).on(
      "value",
      (snapshot) => {
        this.currentBidId = snapshot.val()
      },
      (error) => {
        console.error(error)
      }
    )
  },
  methods: {
    async placeBid() {
      try {
        if (!this.user.id) {
          this.$router.push("/login")
        } else {
          this.bid = Number(this.bid)
          const bid = await this.$store.dispatch("frontEnd/artworks/placeBid", {
            auctionId: this.artwork.auction.id,
            bid: Number(this.bid),
          })
          this.$snotify.success(`You are now the high bidder at $${this.bid}`)
          this.$emit("bidPlaced", this.bid)
          this.bid = undefined
        }
      } catch (error) {
        this.$snotify.error(error)
      }
    },
    AuctionExpired(expired) {
      this.expired = expired
    },
  },
}
</script>
<style lang="scss" scoped>
.scroll-text {
  max-height: 280px;
}

.card {
  border: none;
}

@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}

a {
  color: var(--primary);
  text-decoration: none;
  background: transparent;
}

.slide-img {
  cursor: zoom-in;
}

.text-overflow {
  height: 100px;
  min-height: 130px;
}

.products-page-gallery .vueperslide,
.products-page-gallery .vueperslide__image {
  background-position: center;
}

.vueperslide {
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}
</style>
