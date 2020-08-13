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
              {{ artist.url }}
            </nuxt-link>
          </li>
          <li>
            Artworks
          </li>
          <li>
            <nuxt-link :to="artworkUrl">
              {{ artwork.title }}
            </nuxt-link>
          </li>
          <li>
            Preview
          </li>
        </ul>
      </div>
    </div>
    <section class="ptb-60">
      <div id="WallImageDiv" ref="WallImageDiv">
        <ViewOnWall :artwork="artwork" :wall-images="walls" :artwork-images="artworkImages" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import ViewOnWall from "@/components/frontEnd/artworks/ViewOnWall"

export default {
  name: "ArtworkPreview",
  components: { ViewOnWall },
  async middleware({ store, params }) {
    await store.dispatch("frontEnd/artworks/fetchArtworks", params.artistSlug)
    await store.dispatch("frontEnd/artworks/fetchArtworkBySlug", params)
    await store.dispatch("frontEnd/artworks/fetchWalls")
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      wallImages: (state) => {
        return state.frontEnd.artworks.walls
      },
      artworks: (state) => {
        return state.frontEnd.artworks.artworks
      },
    }),
    artist() {
      return { name: this.artwork.artist.name, slug: this.artwork.artist.slug, url: `/artists/${this.artwork.artist.slug}` }
    },
    artworkUrl() {
      return `/artists/${this.artwork.artist.slug}/artworks/${this.artwork.slug}`
    },
    artworkImages() {
      return this.artworks.map((a) => {
        const coverImage = a.images[a.coverImage]
        return { thumbUrl_265x: coverImage.thumbUrl_265x, imageUrl: coverImage.imageUrl, height: a.height, width: a.width }
      })
    },
    wall() {
      return this.walls.find((wall) => {
        return wall.name == "default"
      })
    },
  },
  head() {
    return {
      title: `${this.artwork.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped></style>
