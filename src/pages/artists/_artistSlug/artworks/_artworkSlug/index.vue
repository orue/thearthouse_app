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
        <div class="row">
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
              <div class="wishlist-compare-btn artwork-links">
                <nuxt-link :to="previewUrl" class="btn btn-light"><i class="ti-eye" /> Enter the Viewing Room</nuxt-link>
                <a href="#" class="btn btn-light" @click="favoriteArtwork"
                  ><i class="ti-heart" /> {{ favoriteArtworkMessage }}
                </a>
                <a href="#" class="btn btn-light"><i class="ti-share" /> Share</a>
              </div>
            </div>
          </client-only>

          <div class="col-lg-6 col-md-6">
            <div class="product-details-content">
              <nuxt-link :to="artist.url">
                <h4>
                  {{ artist.name }}
                </h4>
              </nuxt-link>
              <br />
              <div class="artwork-title">
                <h3>{{ artwork.title }}, {{ artwork.publishYear }}</h3>
              </div>

              <hr />
              <ul class="product-info">
                <li>
                  <span>{{ artwork.materials }}</span>
                </li>
                <li>
                  <span>{{ dimensionsIn }}</span>
                </li>
                <li>
                  <span>{{ dimensionsCm }}</span>
                </li>
                <li>
                  <span>{{ artwork.classification }}</span>
                </li>
                <li v-show="artwork.hasCertificateOfAuthenticity && artwork.price">
                  <span><i class="ti-medall-alt" /> This work includes a certificate of authenticity.</span>
                </li>
              </ul>
              <hr />

              <ul class="product-info">
                <li v-show="artwork.price">
                  <span>Ships from: {{ artwork.location }}</span>
                </li>
                <li>
                  <span v-show="artwork.shippingType">Shipping Type: {{ artwork.shippingType }}</span>
                </li>
                <li>
                  <span v-show="artwork.internationalShipping">
                    International Shipping: ${{ artwork.internationalShipping }}
                  </span>
                </li>
                <li>
                  <span v-show="artwork.domesticShipping">Domestic Shipping: ${{ artwork.domesticShipping }}</span>
                </li>
                <li class="price">
                  <span v-show="artwork.price" class="new-price">Price: ${{ artwork.price }}</span>
                </li>
              </ul>

              <div class="buy-checkbox-btn">
                <div class="item">
                  <div v-if="artwork.buyNowFlag === 'Buy Now'">
                    <b-button block class="btn btn-warning rounded-0 text-white"><span>Buy now</span></b-button>
                  </div>
                  <div v-else-if="artwork.buyNowFlag === 'Contact Gallery'">
                    <b-button block class="btn btn-warning rounded-0 text-white"><span>Contact Gallery</span></b-button>
                  </div>
                  <div v-else>
                    <b-button block disabled class="btn btn-warning rounded-0 text-white">
                      <span>{{ artwork.salesFlag }}</span>
                    </b-button>
                  </div>
                </div>

                <div v-show="artwork.price" class="item">
                  <span>Have a question? Read our FAQs or contact us.</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-12 col-md-12 artwork-info">
            <b-tabs content-class="mt-1" class="tab-minimal tab-minimal-success" nav-wrapper-class="w-10" justified small>
              <b-tab active>
                <template slot="title">
                  <span class="artwork-details"><i class="ti-brush" />About the Work</span>
                </template>
                <div class="text-overflow overflow-auto">
                  <p class="text-justify" v-html="artwork.description" />
                </div>
              </b-tab>
              <b-tab>
                <template slot="title">
                  <span class="artwork-details"><i class="ti-palette" />Additional Information</span>
                </template>
                <div class="text-overflow overflow-auto">
                  <p class="text-justify" v-html="artwork.material" />
                </div>
              </b-tab>
            </b-tabs>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"

export default {
  name: "Artwork",
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
  },
  data: function () {
    return {
      index: null,
    }
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        const artwork = state.frontEnd.artworks.artwork
        return { ...artwork }
      },
      user: (state) => {
        return state.user.user
      },
    }),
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
    artist() {
      return { name: this.artwork.artist.name, slug: this.artwork.artist.slug, url: `/artists/${this.artwork.artist.slug}` }
    },
    previewUrl() {
      return `/artists/${this.artwork.artist.slug}/artworks/${this.artwork.slug}/preview`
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
      return `${this.artwork.width} x ${this.artwork.height} in.`
    },
    dimensionsCm() {
      return `${(this.artwork.width * 2.54).toFixed(2)}
       x ${(this.artwork.height * 2.54).toFixed(2)} cm.`
    },
  },
  mounted() {
    window.addEventListener(
      "contextmenu",
      function (e) {
        e.preventDefault()
      },
      false
    )
  },
  methods: {
    onImgClick(index) {
      this.index = index
    },
    favoriteArtwork() {
      if (!this.user.uid) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/favoriteArtwork", { artworkUrl: this.artworkUrl, favorite: !this.isUserFavorite })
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
.artwork-links {
  text-align: center;
}
.artwork-links .btn {
  font-size: 0.75rem;
}
.artwork-links .btn i {
  font-size: 0.85rem;
}
.artist-name a {
  color: var(--primary);
  padding-bottom: 35px;
}

.scoll-text {
  padding: 5px;
  max-height: 280px;
}

.artist-profile {
  padding-bottom: 45px;
}

.card {
  border: none;
}
.buy-checkbox-btn button {
  // margin-top: 115px;
}

@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
.artwork-title {
  padding-bottom: 1em;
}
.artwork-title h3 {
  display: inline;
}
.artwork-title h5 {
  display: inline;
}
.artwork-wall {
  padding-top: 0.78rem;
  padding-left: 0.5rem;
}

a {
  color: var(--primary);
  text-decoration: none;
  background: transparent;
}

.product-details-content {
  margin-left: 25px;
  margin-right: 25px;
  padding-left: 10px;

  max-height: 540px;
}
.slide-img {
  cursor: zoom-in;
}

.artwork-info {
  padding-top: 40px;
}
.artwork-details {
  color: var(--primary);
}
.text-overflow {
  padding: 5px;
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
