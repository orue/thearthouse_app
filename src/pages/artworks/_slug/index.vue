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
            <nuxt-link to="/artworks">
              Artworks
            </nuxt-link>
          </li>
          <li>{{ artwork.title }}</li>
        </ul>
      </div>
    </div>
    <section class="ptb-60">
      <div id="WallImageDiv" ref="WallImageDiv">
        <ViewArtworkOnWall
          :artwork-image-url="imageUrl"
          :artwork-title="artwork.title"
          :artwork-height="artwork.height"
          :artwork-width="artwork.width"
        />
      </div>
      <img ref="WallImage" style="display: none;" :src="wall.src" />
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import ViewArtworkOnWall from "@/components/UI/ViewArtworkOnWall"

export default {
  name: "ShowArtwork",
  components: { ViewArtworkOnWall },
  async fetch({ store, params }) {
    await store.dispatch("artworks/fetchArtworkBySlug", params.slug)
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.artworks.artwork
      },
    }),
    imageUrl() {
      return this.artwork.imageUrls[0]
    },
    wall() {
      return {
        src: "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/615wall.jpg",
        height: 120,
        width: 228,
      }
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
