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
        <div class="col-lg-12 col-md-12 artist-name">
          <h2>{{ artist.name }}</h2>
          <p>{{ artist.nationality }}, b.{{ artist.dateOfBirth | formatYear }}, {{ artist.birthPlace }}</p>
          <p><i class="fas fa-map-marker-alt" /> {{ artist.basedIn }}</p>
        </div>
        <b-tabs content-class="mt-3" class="tab-minimal tab-minimal-success" justified>
          <b-tab active>
            <template slot="title">Artist's Profile</template>
            <div class="row artist-profile">
              <div class="col-md-4">
                <div class="col-lg-12 col-md-12">
                  <img :src="artist.coverImageUrl" :alt="artist.name" class="img-thumbnail" />
                </div>
              </div>

              <div class="col-md-8">
                <div class="scoll-text overflow-auto">
                  <h5 class="artist-details">Bio</h5>
                  <p class="text-justify" v-html="artist.bio" />
                  <hr />

                  <div class="col-lg-12 col-md-12">
                    <b-button class="btn btn-warning rounded-0 text-white">
                      <span>Follow</span>
                    </b-button>
                    <b-button class="btn btn-warning rounded-0 text-white">
                      <span>Share</span>
                    </b-button>
                  </div>
                </div>
              </div>
              <div class="col-md-12 artist-info">
                <b-tabs
                  content-class="mt-1"
                  class="tab-minimal tab-minimal-success"
                  nav-wrapper-class="w-10"
                  justified
                  small
                >
                  <b-tab active>
                    <template slot="title">
                      <span class="artist-details"> <i class="ti-check-box" />CV</span>
                    </template>
                    <div class="scoll-text overflow-auto">
                      <p class="text-justify" v-html="artist.cv" />
                    </div>
                  </b-tab>
                  <b-tab lazy>
                    <template slot="title">
                      <span class="artist-details"> <i class="ti-brush" />Artist Statement</span>
                    </template>
                    <div class="scoll-text overflow-auto">
                      <p class="text-justify" v-html="artist.artistStatement" />
                    </div>
                  </b-tab>
                  <b-tab lazy>
                    <template slot="title">
                      <span class="artist-details"> <i class="ti-gallery" />Exhibitions</span>
                    </template>
                    <div class="scoll-text overflow-auto">
                      <ul v-for="exhibition in artist.exhibitions" :key="exhibition.title">
                        <li>
                          <nuxt-link :to="exhibition.url"> {{ exhibition.title }} </nuxt-link>
                        </li>
                      </ul>
                    </div>
                  </b-tab>
                </b-tabs>
              </div>
            </div>

            <div class="container-fluid">
              <!-- <div class="row">
                <div class="col-md-8">
                  <div class="col-lg-12 col-md-12">
                    <h4>All Artworks</h4>
                  </div>
                </div>
              </div> -->
              <div class="row artwork-list">
                <div class="col-md-8">
                  <div class="col-lg-12 col-md-12">
                    <h5>All Artworks</h5>
                  </div>
                </div>
                <hr />
                <ArtistArtworks :artworks="artist.artworks" />
              </div>
            </div>
          </b-tab>

          <b-tab lazy>
            <template slot="title"> Go Behind the Scenes </template>
            <BehindTheScenes :artist="artist" />
          </b-tab>
        </b-tabs>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import ArtistArtworks from "@/components/frontEnd/artists/ArtistArtworks.vue"
import BehindTheScenes from "@/components/frontEnd/artists/BehindTheScenes.vue"

export default {
  name: "Artist",
  components: { ArtistArtworks, BehindTheScenes },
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
  max-height: 320px;
}
.artist-details {
  color: #df8023;
}

.artist-info {
  padding-top: 50px;
}
.artwork-list {
  padding-top: 50px;
}

.artist-profile {
  padding-top: 25px;
}

@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
</style>
