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
    </div>
    <section class="news-area ptb-60">
      <div class="container">
        <div v-for="artist in artists" :key="artist.id" class="single-blog-post">
          <div class="row">
            <div class="col-md-4 artist-info">
              <nuxt-link :to="`/artists/${artist.slug}`">
                <h3 class="card-title">{{ artist.name }}</h3>
              </nuxt-link>

              <h6>
                Total works:
                <span>
                  <b-badge pill variant="warning"> {{ artist.totalArtworksCount }} </b-badge>
                </span>
                View all
              </h6>
              <!-- <h6>Total works: {{ artist.totalArtworksCount }}</h6> -->
              <div class="card-text">
                <h6>Related Categories:</h6>
                <p>
                  {{ artist.relatedCategories }}
                </p>
              </div>
            </div>
            <div class="col-md-8">
              <p>Notable Works</p>
              <b-col v-for="artwork in artist.artworks" :key="artwork.id" class="img-column">
                <b-img :src="artwork.coverImageUrl" :alt="artwork.title" fluid />
              </b-col>
              <br />
            </div>
          </div>
        </div>
      </div>
    </section>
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
.img-column {
  float: left;
  width: 25%;
  padding: 3px;
}
.single-blog-post {
  padding-bottom: 10px;
  margin-bottom: 50px;
}
.card-title {
  color: #df8023;
}
.artist-info {
  padding-left: 30px;
}
.card-text {
  padding-top: 60px;
}
</style>
