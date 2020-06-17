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
        <DraggableImage :src="imageUrl" :alt="artwork.title" :height="relativeImageHeight" :width="relativeImageWidth" />
      </div>
      <img ref="WallImage" style="display: none;" :src="wall.src" />
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import DraggableImage from "@/components/UI/DraggableImage"

export default {
  name: "ShowArtwork",
  components: { DraggableImage },
  async fetch({ store, params }) {
    await store.dispatch("artworks/fetchArtworkBySlug", params.slug)
  },
  data() {
    return { relativeImageHeight: 12, relativeImageWidth: 12 }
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
  mounted() {
    const WallImage = this.$refs.WallImage
    const WallImageHeight = WallImage.height
    const WallImageWidth = WallImage.width
    const wallAspectRatio = WallImageWidth / WallImageHeight

    const wallImageDivHeight = 600
    const wallImageDivWidth = 800
    WallImage.height = wallImageDivHeight
    WallImage.width = wallImageDivHeight * wallAspectRatio

    const pixelsPerInch = WallImageWidth / this.wall.width
    const imageHeight = this.artwork.height
    const imageWidth = this.artwork.width

    this.relativeImageHeight = imageHeight * pixelsPerInch
    this.relativeImageWidth = imageWidth * pixelsPerInch

    // debugger
  },
  head() {
    return {
      title: `${this.artwork.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped>
#WallImageDiv {
  background-image: url("https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/615wall.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 800px 600px;
  height: 600px;
  width: 800px;
  position: relative;
  margin: auto;
}
</style>
