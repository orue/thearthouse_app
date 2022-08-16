<template>
  <div>
    <!-- Start Artwork Details Area -->
    <div class="container">
      <client-only>
        <div v-if="showExhibition || showCurrentAuction || showUpcomingAuction" class="row product-details-content-fluid">
          <div v-if="showCurrentAuction || showUpcomingAuction" class="col-md-6 product-info">
            <ArtworkEventCard event-type="auction" :event="artwork.auction || {}" />
          </div>
          <div v-if="showExhibition" class="col-md-6 product-info">
            <ArtworkEventCard event-type="exhibition" :event="artwork.exhibition || {}" />
          </div>
        </div>
      </client-only>
    </div>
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
              <div class="row b-flex justify-content-around p-2 pt-4">
                <nuxt-link v-show="hasDimensions" class="btn text-primary p-2" :to="previewUrl">
                  <i class="ti-eye p-2" />Viewing Room
                </nuxt-link>
                <nuxt-link v-show="artwork.videoUrl" class="btn text-primary p-2" :to="videoUrl">
                  <i class="ti-video-clapper p-2" :to="videoUrl" />Video
                </nuxt-link>
                <a href="#" class="btn text-primary p-2" @click="favoriteArtwork"
                  ><i class="ti-heart p-2" /> {{ favoriteArtworkMessage }}
                </a>
                <social-modal :title="artwork.title" />
              </div>
            </div>
          </client-only>

          <div class="col-lg-6 col-md-6">
            <div class="product-details-content mx-4 pl-2">
              <!-- represented artists' names will direct to their url, submitted artists don't have a dedicated artist page. -->
              <div v-if="artist.url">
                <nuxt-link :to="artist.url">
                  <h2>
                    {{ artist.name }}
                  </h2>
                </nuxt-link>
              </div>
              <div v-else>
                <h2>
                  {{ artist.name }}
                </h2>
              </div>

              <br />
              <div class="artwork-title">
                <h3>{{ artwork.title }}, {{ artwork.publishYear }}</h3>
              </div>

              <hr />
              <ul class="product-info">
                <li>
                  <span>{{ artwork.materials }}</span>
                </li>
                <li v-show="hasDimensions">
                  <span>
                    <strong>H:</strong> {{ artwork.height | formatNumber }} in. x <strong>W:</strong>
                    {{ artwork.width | formatNumber }} in.
                    <span v-show="!isNaN(artwork.depth)"> x <strong>D:</strong> {{ artwork.depth | formatNumber }} in.</span>
                  </span>
                </li>
                <li v-show="hasDimensions">
                  <span>
                    <strong>H:</strong> {{ (artwork.height * 2.54) | formatNumber }} cm. x <strong>W:</strong>
                    {{ (artwork.width * 2.54) | formatNumber }} cm.
                    <span v-show="!isNaN(artwork.depth)">
                      x <strong>D:</strong> {{ (artwork.depth * 2.54) | formatNumber }} cm.</span
                    >
                  </span>
                </li>
                <li>
                  <span>{{ artwork.classification }}</span>
                </li>
                <li v-show="artwork.hasCertificateOfAuthenticity">
                  <span><i class="ti-medall-alt" /> This work includes a certificate of authenticity.</span>
                </li>
              </ul>
              <hr />

              <div v-show="artist.email && artwork.artistUrl">
                <a :href="'mailto:' + artist.email" class="pt-1">
                  <i class="ti-email text-primary" />
                  <span class="menu-title">Contact the Artist</span>
                </a>
                <a :href="artwork.artistUrl" target="_blank" class="pt-3">
                  <i class="ti-world text-primary" />
                  <span class="menu-title">Visit the Artist's Website</span>
                </a>
              </div>

              <ul class="product-info">
                <li v-show="artwork.price && !showCurrentAuction">
                  <span>Ships from: {{ artwork.location }}</span>
                </li>
                <li>
                  <span v-show="artwork.shippingType && !showCurrentAuction">Shipping: {{ artwork.shippingType }}</span>
                </li>
                <li>
                  <span v-show="artwork.allowLocalPickup && !showCurrentAuction"> Local pickup is available </span>
                </li>
              </ul>
              <client-only>
                <div v-if="showCurrentAuction" class="pt-2">
                  <ArtworkAuction ref="ArtworkAuction" :artwork="artwork" :user="user" :show-bid-history="false" />
                  <hr />
                </div>
              </client-only>

              <client-only>
                <div v-if="showCurrentAuction" class="row my-5 py-1">
                  <div class="col-md-6 pt-3">
                    <span v-show="artwork.price" class="new-price">Price: ${{ artwork.price }}</span>
                  </div>
                  <div class="col-md-6 item pt-1">
                    <div v-if="showBuyNow">
                      <b-button block class="btn btn-warning rounded-0 text-white" @click="buyNow">
                        <span>Buy now</span>
                      </b-button>
                    </div>
                    <div v-else-if="artwork.salesFlag === 'For Sale' && artwork.buyNowFlag === 'Contact Gallery'">
                      <b-button block class="btn btn-warning rounded-0 text-white" @click="$router.push('/contact')">
                        <span>Contact Gallery</span>
                      </b-button>
                    </div>
                    <div v-else-if="artwork.salesFlag === 'Not for Sale' || artwork.salesFlag === 'Sold'">
                      <b-button block disabled class="btn btn-warning rounded-0 text-white">
                        <span>{{ artwork.salesFlag }}</span>
                      </b-button>
                    </div>
                  </div>
                </div>
              </client-only>

              <client-only>
                <div v-if="!showCurrentAuction" class="my-5 pt-1">
                  <div class="pt-3">
                    <span v-show="artwork.price > 0" class="new-price">Price: ${{ artwork.price }}</span>
                  </div>
                  <div class="item pt-2">
                    <div v-if="showBuyNow">
                      <b-button block class="btn btn-warning rounded-0 text-white" @click="buyNow">
                        <span>Buy now</span>
                      </b-button>
                      <!-- <b-button block class="btn btn-warning rounded-0 text-white"><span>Contact Gallery</span></b-button> -->
                    </div>
                    <div v-else-if="artwork.salesFlag === 'For Sale' && artwork.buyNowFlag === 'Contact Gallery'">
                      <b-button block class="btn btn-warning rounded-0 text-white" @click="$router.push('/contact')">
                        <span>Contact Gallery</span>
                      </b-button>
                    </div>
                    <div v-else-if="artwork.salesFlag === 'Not for Sale' || artwork.salesFlag === 'Sold'">
                      <b-button block disabled class="btn btn-warning rounded-0 text-white">
                        <span>{{ artwork.salesFlag }}</span>
                      </b-button>
                    </div>
                  </div>
                </div>
              </client-only>
            </div>
          </div>
          <div class="col-lg-12 col-md-12 mt-3 pt-4">
            <b-tabs
              v-show="showTabs"
              content-class="mt-1"
              class="tab-minimal tab-minimal-success pb-3"
              nav-wrapper-class="w-10"
              justified
              small
            >
              <b-tab v-if="showAboutTheWork">
                <template slot="title">
                  <span class="text-primary"><i class="ti-brush" />About the Work</span>
                </template>
                <div class="text-overflow overflow-auto">
                  <CKViewer class="text-justify px-2 .scroll-text" :html-content="artwork.description || ''" />
                </div>
              </b-tab>
              <b-tab v-if="showAdditionalInformation">
                <template slot="title">
                  <span class="text-primary"><i class="ti-palette" />Additional Information</span>
                </template>
                <div class="text-overflow overflow-auto">
                  <p v-show="artwork.signature" class="text-justify px-2 .scroll-text">Signature: {{ artwork.signature }}</p>
                  <p v-show="artwork.series" class="text-justify px-2 .scroll-text">Series: {{ artwork.series }}</p>
                  <p v-show="artwork.framed" class="text-justify px-2 .scroll-text">Framed</p>
                </div>
              </b-tab>
            </b-tabs>

            <div v-if="artist.url">
              <div class="container-fluid">
                <div class="row b-flex">
                  <div class="card-title py-4 pl-4">
                    <h3 class="d-flex justify-content-between">
                      Other Artworks by
                      <nuxt-link :to="artist.url" class="pl-2">
                        {{ artist.name }}
                      </nuxt-link>
                    </h3>
                  </div>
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
import moments from "@/mixins/moments"
import Messages from "@/mixins/Messages"

import ArtworkEventCard from "@/components/frontEnd/artworks/ArtworkEventCard.vue"
import ArtworkAuction from "@/components/frontEnd/artworks/ArtworkAuction.vue"
import CKViewer from "@/components/UI/CKEditor/CKViewer"
import SocialModal from "@/components/frontEnd/SocialModal.vue"

export default {
  name: "ArtworkDetail",
  components: { ArtworkEventCard, ArtworkAuction, CKViewer, SocialModal },
  props: {
    artwork: { type: Object, required: true },
    artist: { type: Object, required: true },
    previewUrl: { type: String, required: true },
    videoUrl: { type: String, required: true },
  },
  data: function () {
    return {
      index: null,
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return state.user.user
      },
    }),
    showAboutTheWork() {
      return Boolean(this.artwork.description)
    },
    showAdditionalInformation() {
      return Boolean(this.artwork.signature || this.artwork.series || this.artwork.framed)
    },
    showTabs() {
      return this.showAboutTheWork || this.showAdditionalInformation
    },
    otherArtworks() {
      return this.artist.artworks.filter((a) => a.id !== this.artwork.id).slice(0, 10)
    },
    isUserFavorite() {
      return this.user.savedArtworkUrls && this.user.savedArtworkUrls.includes(this.artworkUrl)
    },
    favoriteArtworkMessage() {
      if (this.isUserFavorite) {
        return "Saved!"
      } else {
        return "Save"
      }
    },
    artworkUrl() {
      return `/artists/${this.artist.slug}/artworks/${this.artwork.slug}`
    },
    imageUrls() {
      if (this.artwork.images) {
        return this.artwork.images.map((a) => a.imageUrl)
      } else {
        return []
      }
    },
    hasDimensions() {
      return this.artwork.height > 0 && this.artwork.width > 0
    },
    dimensionsIn() {
      let dimensions = `H: ${this.formatNumber(this.artwork.width)} in. x W: ${this.formatNumber(this.artwork.height)} in.`
      if (this.artwork.depth) dimensions = `${dimensions} x D: ${this.formatNumber(this.artwork.depth)} in.`
      return dimensions
    },
    dimensionsCm() {
      const width = this.formatNumber(this.artwork.width * 2.54)
      const height = this.formatNumber(this.artwork.height * 2.54)
      let dimensions = `H: ${height} cm. x W: ${width} cm. `
      if (this.artwork.depth) {
        const depth = this.formatNumber(this.artwork.depth * 2.54)
        dimensions = `${dimensions} x D: ${depth} cm.`
      }
      return dimensions
    },
    showCurrentAuction() {
      const currentTime = moments.UTCTime()
      const auction = this.artwork.auction || {}
      const currentAuction =
        this.artwork.auction &&
        this.artwork.startingBid > 0 &&
        this.artwork.salesFlag !== "Sold" &&
        auction.eventStartDate <= currentTime &&
        auction.eventEndDate >= currentTime
      Messages.LogMessage(this.$axios, "showCurrentAuction", {
        currentTime,
        startingBid: this.artwork.startingBid,
        salesFlag: this.artwork.salesFlag,
        eventStartDate: auction.eventStartDate,
        eventEndDate: auction.eventEndDate,
        currentAuction,
      })
      return currentAuction
    },
    showUpcomingAuction() {
      const currentTime = moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
      return (
        this.artwork.auction &&
        this.artwork.startingBid > 0 &&
        this.artwork.salesFlag !== "Sold" &&
        this.artwork.auction.eventStartDate > currentTime
      )
    },
    showBuyNow() {
      return this.artwork.salesFlag === "For Sale" && this.artwork.buyNowFlag === "Buy Now" && this.artwork.price > 0
    },
    showExhibition() {
      const currentTime = moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
      return this.artwork.exhibition && this.artwork.exhibition.eventEndDate > currentTime
    },
  },
  // mounted() {
  //   const refs = this.$refs
  //   debugger
  //   const artworkAuctionRef = refs.ArtworkAuction
  //   const bidModalRef = artworkAuctionRef.$refs.BidModal
  //   const stripeCCRef = bidModalRef.$refs.$StripeCC
  //   stripeCCRef.MountCard()
  // },
  methods: {
    onImgClick(index) {
      this.index = index
    },
    favoriteArtwork() {
      if (!this.user.id) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/favoriteArtwork", { artworkUrl: this.artworkUrl, favorite: !this.isUserFavorite })
      }
    },
    async buyNow() {
      try {
        // since you can buy without logging in, generate and store a unique id to reserve for this anonymous user
        if (!this.user.id) {
          await this.$store.dispatch("auth/signInAnonymously")
        }
        await this.$store.dispatch("user/order", { artwork: this.artwork })
        this.$router.push("/checkout")
      } catch (error) {
        console.error(error.response)
        this.$snotify.error(error.response.data)
      }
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

.ptb-60 {
  padding-top: 45px;
}
</style>
