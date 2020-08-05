<template>
  <div ref="top">
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>Artists</li>
        </ul>
      </div>
      <div v-for="artist in artists" :key="artist.id" class="container">
        <div class="card-columns">
          <div class="card">
            <div class="col">
              <div class="card-block px-2">
                <h1 class="card-title">{{ artist.name }}</h1>
                <p class="card-text">Overview</p>
                <p>Total works: {{ artist.totalArtworksCount }}</p>
              </div>
            </div>
          </div>
          <div v-for="artwork in artist.artworks" :key="artwork.id" class="card">
            <img :src="artwork.thumbUrl_x180" class="card-img-top" alt="artwork.title" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

script
<script>
import { mapState } from "vuex"

export default {
  async fetch({ store }) {
    await store.dispatch("artists/fetchArtists")
  },

  computed: {
    ...mapState({
      artists: (state) => state.artists.artists,
    }),
  },
}
</script>

<style lang="scss" scoped>
.card {
  border: none;
}
img,
.card-img-top {
  border-radius: 0em;
}

@media (min-width: 576px) {
  .card-columns {
    column-count: 2;
  }
}

@media (min-width: 768px) {
  .card-columns {
    column-count: 3;
  }
}

@media (min-width: 992px) {
  .card-columns {
    column-count: 4;
  }
}

@media (min-width: 1200px) {
  .card-columns {
    column-count: 5;
  }
}
</style>
