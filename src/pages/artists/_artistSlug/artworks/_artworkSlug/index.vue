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
          <li>
            <nuxt-link :to="artist.url">
              {{ artist.name }}
            </nuxt-link>
          </li>
          <li>
            Artworks
          </li>
          <li>
            {{ artwork.title }}
          </li>
        </ul>
      </div>
    </div>

    <section class="blog-details-area ptb-60">
      <div class="container">
        <b-tabs content-class="mt-3" class="tab-minimal tab-minimal-success" justified>
          <b-tab active>
            <template slot="title">Artwork: {{ artwork.title }}</template>
            <nuxt-link v-show="hasDimensions" :to="previewUrl">View Artwork on Wall</nuxt-link>
          </b-tab>
        </b-tabs>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"

export default {
  name: "Artwork",
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
    }),
    artist() {
      return { name: this.artwork.artist.name, slug: this.artwork.artist.slug, url: `/artists/${this.artwork.artist.slug}` }
    },
    previewUrl() {
      return `/artists/${this.artwork.artist.slug}/artworks/${this.artwork.slug}/preview`
    },
    hasDimensions() {
      return this.artwork.height > 0 && this.artwork.width > 0
    },
  },
  head() {
    return {
      title: `${this.artwork.title} - The Art House Gallery`,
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
