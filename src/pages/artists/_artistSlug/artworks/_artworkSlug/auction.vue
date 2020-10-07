<template>
  <div>
    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>
            <nuxt-link to="/artists">
              Artists
            </nuxt-link>
          </li>
          <li>
            <nuxt-link :to="artist.url">
              {{ artist.name }}
            </nuxt-link>
          </li>
          <li>
            {{ artwork.title }}
          </li>
        </ul>
      </div>
    </div>
    <!-- End Page Title Area -->

    <!-- Start Artwork Details Area -->
    <section class="products-details-area ptb-60">
      <div class="container">
        <div class="row" oncontextmenu="return false">
          <client-only>
            <CoolLightBox
              :items="imageUrls"
              :index="index"
              :effect="'fade'"
              :use-zoom-bar="true"
              :full-screen="true"
              @close="index = null"
            />
            <div class="col-lg-6 col-md-6">
              <div class="products-page-gallery">
                <div class="product-page-gallery-main">
                  <vueper-slides
                    fade
                    lazy
                    arrows-outside
                    :bullets="false"
                    :autoplay="false"
                    :touchable="false"
                    fixed-height="540px"
                  >
                    <template v-slot:arrow-left>
                      <i class="icon icon-arrow-left" />
                    </template>

                    <template v-slot:arrow-right>
                      <i class="icon icon-arrow-right" />
                    </template>
                    <vueper-slide
                      v-for="(img, imgIndex) in artwork.images"
                      :key="imgIndex"
                      slide-image-inside
                      :image="img.imageUrl"
                      class="slide-img"
                      @click.native="onImgClick(imgIndex)"
                    />
                  </vueper-slides>
                </div>
              </div>
            </div>
          </client-only>

          <div class="col-lg-6 col-md-6">
            <div class="product-details-content mx-4 pl-2">
              <ul>
                <li v-for="(oldBid, key) in bids" :key="key">
                  {{ oldBid.bid }}
                  @
                  {{ oldBid.bidTime | formatDateTime }}
                </li>
              </ul>
              <hr />
              <div v-show="artwork.startingBid" class="new-price">Starting Bid: ${{ artwork.startingBid }}</div>
              <div v-show="currentBid" class="new-price">Current Bid: ${{ currentBid }}</div>
              <hr />

              <b-form-input v-model="bid" :placeholder="minimumBidPlaceholderText" type="number" />
              <div class="buy-checkbox-btn">
                <div class="item">
                  <b-button block class="btn btn-warning rounded-0 text-white" @click="placeBid">
                    <span>Place Bid</span>
                  </b-button>
                </div>

                <div v-show="artwork.price" class="item">
                  <span>Have a question? Read our FAQs or contact us.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import rtdb from "@/plugins/rtdb"
const url = `auctions/XaKmBYnGO8wg4VEqHPgF/artworks/uJzOhWgCPJPWciYAEXLf`

export default {
  name: "Artwork",
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
  },
  data: function () {
    return {
      index: null,
      bidInfo: {},
      bid: undefined,
    }
  },
  firebase: { bidInfo: rtdb.ref(url) },
  computed: {
    ...mapState({
      artwork: (state) => {
        const artwork = { ...state.frontEnd.artworks.artwork }
        return artwork
      },
      user: (state) => {
        return state.user.user
      },
    }),
    auctionId() {
      return this.artwork.auction.id
    },
    bidInfoUrl() {
      return `auctions/${this.auctionId}/artworks/${this.artwork.id}`
    },
    artworkUrl() {
      return `/artists/${this.artist.slug}/artworks/${this.artwork.slug}`
    },
    artist() {
      return { name: this.artwork.artist.name, slug: this.artwork.artist.slug, url: `/artists/${this.artwork.artist.slug}` }
    },
    imageUrls() {
      if (this.artwork.images) {
        return this.artwork.images.map((a) => a.imageUrl)
      } else {
        return []
      }
    },
    bids() {
      return this.bidInfo.bids
    },
    currentBid() {
      if (this.bidInfo.currentBidId) {
        return Number(this.bidInfo.bids[this.bidInfo.currentBidId].bid)
      } else return 0
    },
    minimumBid() {
      if (this.bidInfo.currentBidId) {
        return Number(this.bidInfo.bids[this.bidInfo.currentBidId].bid) + 1
      } else return this.artwork.startingBid || 1
    },
    minimumBidPlaceholderText() {
      return `Enter ${this.minimumBid} or higher`
    },
  },
  methods: {
    onImgClick(index) {
      this.index = index
    },
    async placeBid() {
      try {
        if (!this.user.id) {
          this.$router.push("/login")
        } else {
          const bid = await this.$store.dispatch("frontEnd/artworks/placeBid", {
            auctionId: this.auctionId,
            userId: this.user.id,
            bid: this.bid,
          })
          console.log(bid)
        }
      } catch (error) {
        this.$snotify.error(error)
      }
    },
  },
  head() {
    return {
      title: `${this.artwork.title} - The Art House Gallery`,
    }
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
