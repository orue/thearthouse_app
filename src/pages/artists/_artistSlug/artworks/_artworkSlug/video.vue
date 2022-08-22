<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Artists', url: '/artists' },
        { text: artist.name, url: artist.url },
        { text: artwork.title, url: artworkUrl },
        { text: 'Video', url: '' },
      ]"
    />
    <section class="ptb-60 d-none d-sm-none d-md-block">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> Video</h2>
        </div>
        <div class="p-3 text-center">
          <h3>
            <span>{{ artwork.title }}</span> by <span class="text-primary">{{ artist.name }}</span>
          </h3>
        </div>
        <div class="row">
          <div class="col-md-12">
            <client-only>
              <div class="embed-responsive embed-responsive-16by9">
                <iframe
                  :src="artwork.videoUrl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                />
              </div>
            </client-only>
          </div>
        </div>
        <hr />
        <div class="container-fluid">
          <div class="row b-flex">
            <div class="card-title py-4 pl-4">
              <h3 class="d-flex justify-content-between">
                Other Artworks by
                <nuxt-link :to="artist.url" class="pl-2">
                  {{ artist.name }}
                </nuxt-link>
              </h3>
            </div>

            <ArtworkCardGroup :artworks="otherArtworks" :artist-name="artist.name" image-field-name="thumbUrl" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup.vue"

import { mapState } from "vuex"

export default {
  name: "ArtworkVideo",
  components: { ArtworkCardGroup, BreadCrumbs },
  async middleware({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
    await store.dispatch("frontEnd/artworks/fetchArtworkCardGroupData", params.artistSlug)
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      artworks: (state) => {
        return state.frontEnd.artworks.artworkCardGroupData || []
      },
      artist: (state) => {
        return state.frontEnd.artworks.artist
      },
    }),
    otherArtworks() {
      return this.artworks.filter((a) => a.id !== this.artwork.id).slice(0, 10)
    },
    videoUrl() {
      return this.artwork.videoUrl || ""
    },
    artworkUrl() {
      return `${this.artist.url}/artworks/${this.artwork.slug}`
    },
    artistName() {
      return this.artist ? this.artist.name || "" : ""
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
.section-title h2 .dot {
  border: 1px solid #df8023;
}
.section-title h2 .dot::before {
  background: #df8023;
}

a {
  color: var(--primary);
  text-decoration: none;
  background: transparent;
}

@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
</style>
