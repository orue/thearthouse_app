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
        <b-tabs content-class="mt-3" class="tab-minimal tab-minimal-success" justified>
          <b-tab active>
            <template slot="title">Artist's Profile</template>
            <div class="row">
              <div class="col-md-8">
                <div class="col-lg-12 col-md-12 artist-name">
                  <h2>{{ artist.name }}</h2>
                  <p>{{ artist.nationality }}, b.{{ artist.dateOfBirth | formatYear }}, {{ artist.birthPlace }}</p>
                  <p><i class="fas fa-map-marker-alt" /> {{ artist.basedIn }}</p>
                </div>
              </div>
            </div>
            <div class="row artist-profile">
              <div class="col-md-4">
                <div class="col-lg-12 col-md-12">
                  <img :src="artist.coverImageUrl" :alt="artist.name" class="img-thumbnail" />
                </div>
                <div class="col-lg-12 col-md-12" />
              </div>
              <div class="col-md-8">
                <b-tabs
                  content-class="mt-1"
                  class="tab-minimal tab-minimal-success"
                  nav-wrapper-class="w-10"
                  justified
                  small
                >
                  <b-tab active>
                    <template slot="title">Bio</template>
                    <div class="scoll-text overflow-auto">
                      <p class="text-justify" v-html="artist.bio" />
                    </div>
                  </b-tab>
                  <b-tab>
                    <template slot="title">CV</template>
                    <p>{{ artist.cv }}</p>
                  </b-tab>
                  <b-tab>
                    <template slot="title">Exhibitions</template>
                    <p>{{ artist.artistStatement }}</p>
                  </b-tab>
                  <b-tab>
                    <template slot="title">Artist Statement</template>
                  </b-tab>
                </b-tabs>
              </div>
            </div>
            <hr />
            <div class="container-fluid">
              <!-- <div class="row">
                <div class="col-md-8">
                  <div class="col-lg-12 col-md-12">
                    <h4>All Artworks</h4>
                  </div>
                </div>
              </div> -->

              <div class="row">
                <b-card-group columns>
                  <div v-for="artwork in artist.artworks" :key="artwork.id">
                    <nuxt-link :to="artwork.url">
                      <b-card :img-src="artwork.thumbUrl_265x" :alt="artwork.title" img-top>
                        <b-card-text>
                          <div>
                            <p>{{ artwork.title }}</p>
                            <p>${{ artwork.price }}.00</p>
                          </div>
                        </b-card-text>
                      </b-card>
                    </nuxt-link>
                  </div>
                </b-card-group>
              </div>
            </div>
          </b-tab>

          <b-tab>
            <template slot="title"> Go Behind the Scenes </template>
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
    await store.dispatch("frontEnd/artists/fetchArtistBySlug", params.artistSlug)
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
.artist-name {
  color: #df8023;
  padding-bottom: 35px;
}
.scoll-text {
  padding: 5px;
  max-height: 280px;
}

.artist-profile {
  padding-bottom: 45px;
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
</style>
