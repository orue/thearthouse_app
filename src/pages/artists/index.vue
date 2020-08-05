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
        <div class="row">
          <div class="card">
            <div class="col">
              <div class="card-block px-2">
                <h1 class="card-title">{{ artist.name }}</h1>
                <p class="card-text">Overview</p>
                <p>Total works: {{ artist.totalArtworksCount }}</p>
              </div>
            </div>
          </div>
          <!-- <b-carousel ...>
            <b-carousel-slide>
              <template v-slot:img>
                <b-card-group v-for="artwork in artist.artworks" :key="artwork.id">
                  <b-card :src="artwork.thumbUrl_x180" overlay />
                </b-card-group>
              </template>
            </b-carousel-slide>
          </b-carousel> -->

          <div class="carousel slide">
            <div class="carousel-inner">
              <div class="row">
                <div v-for="artwork in artist.artworks" :key="artwork.id" class="card">
                  <img
                    :src="artwork.thumbUrl_x180"
                    class="col-12 col-md d-flex align-items-center justify-content-center"
                    alt="artwork.title"
                  />
                </div>
              </div>
            </div>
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
.carousel-item {
  .col,
  .col-sm,
  .col-md {
    margin: 2px;
    height: 180px;
    // background-size: cover;
    // background-position: center center;
  }
}
</style>
