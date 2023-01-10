<template>
  <div>
    <client-only>
      <Timer :deadline="artwork.auction.eventEndDate" label-prefix="Time left:" @TimerExpired="AuctionExpired" />
      <div v-show="!expired">
        <div v-show="currentBid" class="pt-2 new-price">
          <span>Current bid: ${{ currentBidAmount }}</span>
          <span v-show="highestBidder" class="text-primary">(you are the highest bidder)</span>
        </div>
        <div v-show="!currentBid" class="pt-2 new-price">
          <span>Starting bid: ${{ minimumBid }}</span>
        </div>

        <div v-if="allowBid" class="row">
          <div class="col-md-6 pt-4">
            <b-form-input v-model="bid" :placeholder="minimumBidPlaceholderText" type="number" />
          </div>

          <div class="buy-checkbox-btn col-md-6">
            <BidModal
              ref="BidModal"
              :artwork="artwork"
              :bid="Number(bid)"
              :current-bid-amount="currentBidAmount"
              @placeBid="placeBid"
            />
          </div>
        </div>

        <!-- allowBid = false - user is either not logged in or has an unverified email address -->
        <div v-else class="row">
          <div class="row">
            <div v-if="loggedIn" class="col-md-12 pt-4">
              <p><nuxt-link to="/profile"> Please verify your email to place a bid </nuxt-link></p>
            </div>
            <div v-else class="col-md-12 pt-4">
              <p><nuxt-link to="/login"> Please sign in to place a bid </nuxt-link></p>
            </div>
          </div>
        </div>
      </div>

      <div v-show="expired">
        <div v-show="currentBid" class="new-price">Final bid: ${{ currentBidAmount }}</div>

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
import Messages from "@/mixins/Messages"
import Timer from "@/components/shared/Timer"
import BidModal from "@/components/frontEnd/auctions/BidModal.vue"

export default {
  name: "ArtworkAuction",
  components: { Timer, BidModal },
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
        return this.bids[this.currentBidId]
      } else return undefined
    },
    currentBidAmount() {
      if (this.currentBid !== undefined) {
        return Number(this.currentBid.bid)
      } else return 0
    },
    minimumBid() {
      return this.currentBidAmount ? this.currentBidAmount + 1 : this.artwork.startingBid
    },
    minimumBidPlaceholderText() {
      return `Enter $${this.minimumBid} or higher`
    },
    highestBidder() {
      return this.currentBid && this.user.id === this.currentBid.userId
    },
    wonAuction() {
      return this.expired && this.highestBidder
    },
    loggedIn() {
      return this.$store.state.auth.user && !this.$store.state.auth.user.anonymous
    },
    allowBid() {
      return this.$store.state.auth.user && this.$store.state.auth.user.emailVerified === true
    },
  },
  watch: {
    highestBidder(newValue) {
      if (this.highestBidder === true && newValue === false) {
        this.$snotify.error("You have been outbid!")
      }
    },
  },
  async created() {
    const bidsUrl = this.bidInfoUrl + "/bids"
    this.$fire.database.ref(bidsUrl).on(
      "child_added",
      (snapshot, previousKey) => {
        this.bids[snapshot.key] = snapshot.val()
      },
      (error) => {
        Messages.LogError(this.$axios, "error getting bids", error, { bidsUrl })
      }
    )

    const currentBidIdUrl = this.bidInfoUrl + "/currentBidId"
    this.$fire.database.ref(currentBidIdUrl).on(
      "value",
      (snapshot) => {
        this.currentBidId = snapshot.val()
      },
      (error) => {
        Messages.LogError(this.$axios, "error getting current bid", error, { bidsUrl, currentBidIdUrl })
      }
    )
  },
  methods: {
    async placeBid({ bid }) {
      this.bid = bid
      try {
        if (!this.user.id) {
          this.$router.push("/login")
        } else {
          const bid = await this.$store.dispatch("frontEnd/artworks/placeBid", {
            auctionId: this.artwork.auction.id,
            bid: Number(this.bid),
          })
          this.$snotify.success(`You are now the high bidder at $${this.bid}`)
          this.$emit("bidPlaced", this.bid)
          this.bid = undefined
        }
      } catch (error) {
        Messages.LogError(this.$axios, "error placing bid", error, { bid })
        this.$snotify.error(error)
      }
    },
    AuctionExpired(expired) {
      Messages.LogMessage(this.$axios, "AuctionExpired", { expired }, false)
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
