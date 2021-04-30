<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Exhibitions', url: '/exhibitions' },
        { text: exhibition.title, url: exhibition.url },
        { text: 'Artworks', url: exhibition.url },
        { text: artwork.title, url: '' },
      ]"
    />
    <ArtworkDetail :artwork="artwork" :artist="artist" :preview-url="previewUrl" />
  </div>
</template>

<script>
import { mapState } from "vuex"
import moments from "@/mixins/moments"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import ArtworkDetail from "@/components/frontEnd/artworks/ArtworkDetail.vue"

export default {
  name: "Artwork",
  components: { BreadCrumbs, ArtworkDetail },
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/exhibitions/fetchSubmissionArtwork", {
      exhibitionSlug: params.exhibitionSlug,
      artworkSlug: params.artworkSlug,
    })
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
  },
  data: function () {
    return {
      index: null,
    }
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        const artwork = state.frontEnd.exhibitions.submissionArtwork || {}
        if (artwork.size) {
          artwork.height = artwork.size.height
          artwork.width = artwork.size.width
          artwork.depth = artwork.size.depth
        }
        return artwork
      },
      exhibition: (state) => {
        return state.frontEnd.exhibitions.exhibition || {}
      },
      user: (state) => {
        return state.user.user
      },
    }),
    artist() {
      const artist = { ...this.artwork.artistInfo, ...this.artwork.artistInfo.address }
      return artist
    },
    otherArtworks() {
      return []
    },
    isUserFavorite() {
      return this.user.savedArtworkUrls && this.user.savedArtworkUrls.includes(this.artwork.url)
    },
    favoriteArtworkMessage() {
      if (this.isUserFavorite) {
        return "Saved!"
      } else {
        return "Save"
      }
    },
    previewUrl() {
      return `${this.artwork.url}/preview`
    },
    imageUrls() {
      if (this.artwork.images) {
        return this.artwork.images.map((a) => a.imageUrl)
      } else {
        return []
      }
    },
    hasDimensions() {
      return this.artwork.size.height > 0 && this.artwork.size.width > 0
    },
    dimensionsIn() {
      return `${this.artwork.size.width} x ${this.artwork.size.height} in.`
    },
    dimensionsCm() {
      return `${(this.artwork.size.width * 2.54).toFixed(2)}
       x ${(this.artwork.size.height * 2.54).toFixed(2)} cm.`
    },
    showCurrentAuction() {
      const currentTime = moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
      return (
        this.artwork.auction &&
        this.artwork.startingBid > 0 &&
        this.artwork.salesFlag !== "Sold" &&
        this.artwork.auction.eventStartDate <= currentTime &&
        this.artwork.auction.eventEndDate >= currentTime
      )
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
  },
  methods: {
    onImgClick(index) {
      this.index = index
    },
    favoriteArtwork() {
      if (!this.user.id) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/favoriteArtwork", { artworkUrl: this.artwork.url, favorite: !this.isUserFavorite })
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

.ptb-60 {
  padding-top: 45px;
}
</style>
