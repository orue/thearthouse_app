<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Artists', url: '/artists' },
        { text: artist.name, url: artist.url },
        { text: artwork.title, url: '' },
      ]"
    />
    <ArtworkDetail :artwork="artwork" :artist="artist" :preview-url="previewUrl" :video-url="videoUrl" />
    <ArtworkCardGroup :artworks="otherArtworks" :artist-name="artist.name" :image-field-name="'thumbUrl_265x'" />
  </div>
</template>

<script>
import { mapState } from "vuex"
import moments from "@/mixins/moments"
import Messages from "@/mixins/Messages"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import ArtworkDetail from "@/components/frontEnd/artworks/ArtworkDetail"
import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup"

export default {
  name: "Artwork",
  components: { BreadCrumbs, ArtworkDetail, ArtworkCardGroup },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/artists/fetchArtistBySlug", params.artistSlug)
    await store.dispatch("frontEnd/artworks/fetchArtworks", params.artistSlug)
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
    const artist = store.state.frontEnd.artists.artist
    if (artist && artist.isPublished === false) {
      return redirect("/")
    }
  },
  data: function () {
    return {
      index: null,
    }
  },
  computed: {
    ...mapState({
      artist: (state) => {
        return { ...state.frontEnd.artists.artist, url: `/artists/${state.frontEnd.artists.artist.slug}` }
      },
      artwork: (state) => {
        const artwork = { ...state.frontEnd.artworks.artwork }
        return artwork
      },
      user: (state) => {
        return state.user.user
      },
    }),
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
    previewUrl() {
      return `/artists/${this.artwork.artist.slug}/artworks/${this.artwork.slug}/preview`
    },
    videoUrl() {
      return `/artists/${this.artwork.artist.slug}/artworks/${this.artwork.slug}/video`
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
      let dimensions = `H: ${this.artwork.width} in. x W: ${this.artwork.height} in.`
      if (this.artwork.depth) dimensions = `${dimensions} x D: ${this.artwork.depth} in.`
      return dimensions
    },
    dimensionsCm() {
      const width = this.artwork.width * 2.54
      const height = this.artwork.height * 2.54
      let dimensions = `H: ${height} cm. x W: ${width} cm. `
      if (this.artwork.depth) {
        const depth = this.artwork.depth * 2.54
        dimensions = `${dimensions} x D: ${depth} cm.`
      }
      return dimensions
    },
    showCurrentAuction() {
      const currentTime = moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
      const auction = this.artwork.auction || {}
      const currentAuction =
        this.artwork.auction &&
        this.artwork.startingBid > 0 &&
        this.artwork.salesFlag !== "Sold" &&
        auction.eventStartDate <= currentTime &&
        auction.eventEndDate >= currentTime
      // Messages.LogMessage(this.$axios, "showCurrentAuction", {
      //   currentTime,
      //   startingBid: this.artwork.startingBid,
      //   salesFlag: this.artwork.salesFlag,
      //   eventStartDate: auction.eventStartDate,
      //   eventEndDate: auction.eventEndDate,
      //   currentAuction,
      // })
      return currentAuction
    },
    currentTime() {
      return moments.UTCTime()
    },
    showUpcomingAuction() {
      return (
        this.artwork.auction &&
        this.artwork.startingBid > 0 &&
        this.artwork.salesFlag !== "Sold" &&
        this.artwork.auction.eventStartDate > this.currentTime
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
