<template>
  <b-card-group columns>
    <div v-for="artwork in artworks" :key="artwork.id">
      <nuxt-link :to="artwork.url">
        <b-card :img-src="artwork.thumbUrl_265x" :alt="artwork.title" img-top>
          <b-card-body>
            <b-card-title>{{ artwork.title }}</b-card-title>
            <b-card-sub-title class="mb-2">
              <span v-if="artwork.price">${{ artwork.price }}</span>
              <span v-else>{{ artwork.salesFlag }}</span>
            </b-card-sub-title>
          </b-card-body>
        </b-card>
      </nuxt-link>
    </div>
  </b-card-group>
</template>

<script>
export default {
  name: "ArtistArtworks",
  props: { artworks: { type: Array, required: true } },
}
</script>

<style lang="scss" scoped>
.card {
  border: none;
}

.card .card-body {
  padding-top: 0.5rem;
  padding-left: 0.5rem;
}
</style>
