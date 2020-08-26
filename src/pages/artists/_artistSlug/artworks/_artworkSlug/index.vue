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
            Artworks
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
                  <vueper-slides :bullets="false">
                    <vueper-slide
                      v-for="(img, imgIndex) in artwork.images"
                      :key="imgIndex"
                      :image="img.imageUrl"
                      class="img-over"
                      @click.native="onImgClick(imgIndex)"
                    />
                  </vueper-slides>
                </div>
              </div>
              <div v-show="hasDimensions" class="artwork-wall">
                <nuxt-link :to="previewUrl"><i class="fas fa-eye" /> See this artwork on my wall</nuxt-link>
              </div>
            </div>
          </client-only>
          <div class="col-lg-6 col-md-6">
            <div class="product-details-content">
              <nuxt-link :to="artist.url">
                {{ artist.name }}
              </nuxt-link>
              <br />
              <div class="artwork-title">
                <h3>{{ artwork.title }}</h3>
                <h5>, {{ artwork.publishYear }}</h5>
              </div>
              <div class="price">
                <span class="new-price">${{ artwork.price }}</span>
              </div>

              <ul class="product-info">
                <li>
                  <span>{{ artwork.medium }}</span>
                </li>

                <li>
                  <span>{{ artwork.classification }}</span>
                </li>
              </ul>
              <div class="buy-checkbox-btn">
                <div class="item">
                  <div v-if="artwork.buyNowFlag === 'Buy Now'">
                    <b-button block class="btn btn-warning rounded-0 text-white"><span>Buy now</span></b-button>
                  </div>
                  <div v-else>
                    <b-button block class="btn btn-warning rounded-0 text-white"><span>Contact Gallery</span></b-button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-12 col-md-12">
            <div class="tab products-details-tab">
              <div class="row">
                <div class="col-lg-12 col-md-12">
                  <ul class="tabs">
                    <li>
                      <a href="#">
                        <div class="dot" />
                        Description
                      </a>
                    </li>
                  </ul>
                </div>

                <div class="col-lg-12 col-md-12">
                  <div class="tab_content">
                    <div class="tabs_item">
                      <div class="products-details-tab-content">
                        <p>{{ artwork.description }}</p>
                      </div>
                    </div>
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
        return state.frontEnd.artworks.artwork
      },
    }),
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
  },
  methods: {
    onImgClick(index) {
      this.index = index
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
.artist-name a {
  color: #df8023;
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
  color: #df8023;
  text-decoration: none;
  background: transparent;
}
.img-over {
  cursor: pointer;
}
</style>
