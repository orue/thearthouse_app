<template>
  <div>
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
          <li>{{ artist.name }}</li>
        </ul>
      </div>
    </div>
    <section class="blog-details-area ptb-60">
      <div class="container">
        <b-tabs content-class="mt-4" class="tab-minimal tab-minimal-success" justified>
          <b-tab active>
            <template slot="title">Artist's Profile</template>
            <div class="row">
              <div class="col-md-4">
                <div class="col-lg-12 col-md-12">
                  <h3>{{ artist.name }}</h3>
                  <p>{{ artist.nationality }}, {{ artist.dateOfBirth | formatYear }}</p>
                </div>
                <div class="col-lg-12 col-md-12">
                  <img :src="artist.coverImageUrl" :alt="artist.name" thumbnail />
                </div>
              </div>
              <div class="col-md-8">
                <h5>Bio:</h5>
                <div class="scoll-text overflow-auto">
                  <p class="text-justify" v-html="artist.bio" />
                </div>
                <hr />
                <h6>Related Categories:</h6>
                <div class="scoll-text overflow-auto">
                  <p class="text-justify" v-html="artist.overview" />
                </div>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-12">
                <b-tabs content-class="mt-3" class="tab-minimal tab-minimal-success" fill>
                  <b-tab active>
                    <template slot="title">Artist Statement</template>
                  </b-tab>
                  <b-tab>
                    <template slot="title">CV</template>
                    <p>{{ artist.cv }}</p>
                  </b-tab>
                  <b-tab>
                    <template slot="title">Exhibitions</template>
                    <p>{{ artist.artistStatement }}</p>
                  </b-tab>
                </b-tabs>
              </div>
            </div>
            <hr />
            <div class="row">
              <div v-for="artwork in artist.artworks" :key="artwork.id" class="col-lg-12 col-md-12">
                <b-img :src="artwork.coverImageUrl" :alt="artwork.title" fluid />
              </div>
            </div>
          </b-tab>
          <b-tab>
            <template slot="title"> Go Behind the scenes </template>
            <p>{{ artist.btsArtistPhilosophy }}</p>
          </b-tab>
        </b-tabs>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"

export default {
  name: "Artist",
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/artists/fetchArtistBySlug", params.slug)
  },
  computed: {
    ...mapState({
      artist: (state) => {
        return state.frontEnd.artists.artist
      },
    }),
  },
  head() {
    return {
      title: `${this.artist.name} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped>
h3 {
  color: #df8023;
}

.scoll-text {
  padding: 5px;
  max-height: 150px;
}
</style>
