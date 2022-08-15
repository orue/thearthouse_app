<template>
  <nuxt-link :to="artwork.url">
    <b-card :img-src="artwork[imageFieldName]" :alt="artwork.title" img-top>
      <b-card-body>
        <b-card-title class="pt-2">{{ artistName }}</b-card-title>
        <b-card-sub-title> {{ artwork.title }}, {{ artwork.publishYear }} </b-card-sub-title>
        <b-card-text v-show="showPrice" class="pt-1">
          <div v-if="isAuction">
            <span v-if="artwork.currentBid > 0">Current Bid: {{ artwork.currentBid }} </span>
            <span v-else>Starting Bid: {{ artwork.startingBid }}</span>
          </div>
          <div v-else>
            <span v-if="artworkPrice !== ''">${{ artworkPrice }}</span>
            <span v-else>{{ artwork.salesFlag }}</span>
          </div>
        </b-card-text>
      </b-card-body>
    </b-card>
  </nuxt-link>
</template>

<script>
export default {
  name: "ArtworkCard",
  props: {
    artwork: { type: Object, required: true },
    artistName: { type: String, required: true },
    imageFieldName: {
      type: String,
      required: false,
      default() {
        return "thumbUrl_265x"
      },
    },
    showPrice: {
      type: Boolean,
      required: false,
      default() {
        return true
      },
    },
    isAuction: {
      type: Boolean,
      required: false,
      default() {
        return false
      },
    },
  },
  computed: {
    artworkPrice() {
      if (this.artwork.price === "0") {
        return ""
      }
      if (this.artwork.salesFlag === "For Sale") {
        if (this.artwork.buyNowFlag === "Buy Now") {
          return this.artwork.price
        } else if (this.artwork.buyNowFlag === "Contact Gallery") {
          return `${this.artwork.price} + S/H`
        } else return ""
      } else {
        return ""
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.card {
  border: none;
}
.card .card-title {
  margin-bottom: 0.2rem;
}

.card .card-body {
  padding-top: 3px;
  padding-bottom: 20px;
  padding-left: 0px;
}

p {
  line-height: 0.58rem;
  color: var(--primary);
}
</style>
