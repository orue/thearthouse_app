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
            <!-- <div class="row">
              <div class="col-md-8">
                <div class="col-lg-12 col-md-12 artist-name">
                  <h2>{{ artist.name }}</h2>
                  <p>{{ artist.nationality }}, b.{{ artist.dateOfBirth | formatYear }}, {{ artist.birthPlace }}</p>
                  <p><i class="fas fa-map-marker-alt" /> {{ artist.basedIn }}</p>
                </div>
              </div>
            </div> -->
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
                <b-card-group columns>
                  <div v-for="artwork in artist.artworks" :key="artwork.id">
                    <nuxt-link :to="artwork.url">
                      <b-card :img-src="artwork.thumbUrl_265x" :alt="artwork.title" img-top>
                        <b-card-text>
                          <div class="artwork-info">
                            <h5>{{ artwork.title }}</h5>
                            <p v-if="artwork.price">${{ artwork.price }}</p>
                            <p v-else>{{ artwork.salesFlag }}</p>
                          </div>
                        </b-card-text>
                      </b-card>
                    </nuxt-link>
                  </div>
                </b-card-group>
              </div>
            </div>
          </b-tab>

          <b-tab lazy>
            <template slot="title"> Go Behind the Scenes </template>
            <div class="row">
              <!-- <div class="col-md-8">
                <div class="col-lg-12 col-md-12 artist-name">
                  <h2>{{ artist.name }}</h2>
                  <p>{{ artist.nationality }}, b.{{ artist.dateOfBirth | formatYear }}, {{ artist.birthPlace }}</p>
                  <p><i class="fas fa-map-marker-alt" /> {{ artist.basedIn }}</p>
                </div>
              </div> -->
            </div>
            <div class="row artist-profile">
              <div class="col-md-4">
                <div class="col-lg-12 col-md-12">
                  <b-img :src="artist.btsProfileImage.imageUrl" rounded="circle" :alt="artist.name" class="img-thumbnail" />
                </div>
              </div>
              <div class="col-md-8">
                <div class="scoll-text overflow-auto">
                  <h5 class="artist-details">Artist Philosophy</h5>
                  <p class="text-justify" v-html="artist.btsArtistPhilosophy" />
                  <hr />

                  <div class="col-lg-12 col-md-12">
                    <b-button v-b-modal.contact-artist class="btn btn-warning rounded-0 text-white">
                      <span>Contact this Artist</span>
                    </b-button>
                    <b-modal
                      id="contact-artist"
                      title="Contact this Artist"
                      button-size="sm"
                      centered
                      hide-header-close
                      hide-backdrop
                      class="modal-xl"
                      content-class="shadow"
                    >
                      <p>Form Go Here</p>
                    </b-modal>
                  </div>
                </div>
              </div>
            </div>
            <hr />
            <div class="container-fluid">
              <div class="row artwork-list">
                <b-card-group columns>
                  <div v-for="btsImage in artist.btsImages" :key="btsImage.fileName">
                    <b-card-img-lazy :src="btsImage.imageUrl" alt="Behind the Scenes" top />
                    <b-card-text>
                      <div class="artwork-info">
                        <p>{{ btsImage.caption }}</p>
                      </div>
                    </b-card-text>
                  </div>
                </b-card-group>
              </div>
            </div>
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

.card {
  border: none;
}

.card .card-body {
  padding-top: 0.5rem;
  padding-left: 0.5rem;
}

@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
</style>
