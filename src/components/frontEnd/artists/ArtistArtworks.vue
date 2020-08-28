<template>
  <b-card-group columns>
    <div v-for="artwork in artworks" :key="artwork.id">
      <nuxt-link :to="artwork.url">
        <b-card :img-src="artwork.thumbUrl_265x" :alt="artwork.title" img-top>
          <b-card-body>
            <b-card-title>{{ artist }}</b-card-title>
            <b-card-sub-title> {{ artwork.title }}, {{ artwork.publishYear }} </b-card-sub-title>
            <b-card-text>
              <span v-if="artwork.price">${{ artwork.price }}</span>
              <span v-else>{{ artwork.salesFlag }}</span>
            </b-card-text>
          </b-card-body>
        </b-card>
      </nuxt-link>
    </div>
  </b-card-group>
</template>

<script>
export default {
  name: "ArtistArtworks",
  props: {
    artworks: { type: Array, required: true },
    artist: { type: String, required: true },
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
