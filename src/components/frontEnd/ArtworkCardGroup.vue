<template>
  <div class="container">
    <b-card-group columns>
      <div v-for="artwork in artworks" :key="artwork.id">
        <ArtworkCard
          :artwork="artwork"
          :artist-name="artwork.artistName || artistName"
          :show-price="showPrice"
          :image-field-name="imageFieldName"
          :is-auction="isAuction"
        />
      </div>
    </b-card-group>
  </div>
</template>

<script>
import ArtworkCard from "./ArtworkCard"

export default {
  name: "ArtworkCardGroup",
  components: { ArtworkCard },
  props: {
    artworks: { type: Array, required: true },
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

@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
</style>
