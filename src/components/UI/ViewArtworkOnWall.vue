<template>
  <section class="ptb-60">
    <div id="WallImageDiv" ref="WallImageDiv" :style="{ backgroundImage: 'url(' + wall.src + ')' }">
      <DraggableImage
        :src="artworkImageUrl"
        :alt="artwork.title"
        :height="relativeImageHeight"
        :width="relativeImageWidth"
      />
    </div>
    <img ref="WallImage" style="display: none;" :src="wall.src" />
  </section>
</template>

<script>
import { mapState } from "vuex"
import DraggableImage from "@/components/UI/DraggableImage"

export default {
  name: "ViewArtworkOnWall",
  components: { DraggableImage },
  props: {
    artwork: {
      type: Object,
      required: true,
    },
  },
  data() {
    return { relativeImageHeight: 0, relativeImageWidth: 0 }
  },
  computed: {
    artworkImageUrl() {
      return this.artwork.imageUrls[0]
    },
    artworkAspectRatio() {
      return this.artwork.width / this.artwork.height
    },
    wall() {
      //todo: this should come from the store
      //todo: ideally, we should get imageDimensions from the image when it is loaded
      return {
        src: "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/walls/615wall.jpg",
        wallDimensions: { height: 120, width: 228 },
        imageDimensions: { height: 3024, width: 4032 },
      }
    },
    pixelsPerInch() {
      return this.wall.imageDimensions.width / this.wall.wallDimensions.width
    },
  },
  mounted() {
    const wallImageHeight = this.wall.imageDimensions.height
    const wallImageWidth = this.wall.imageDimensions.width
    const wallAspectRatio = wallImageWidth / wallImageHeight

    const wallImageDivHeight = 600
    const wallImageDivWidth = 800
    this.$refs.WallImageDiv.height = wallImageDivHeight
    this.$refs.WallImageDiv.width = wallImageDivHeight * this.artworkAspectRatio

    this.relativeImageHeight = this.artwork.height * this.pixelsPerInch
    this.relativeImageWidth = this.artwork.width * this.pixelsPerInch
  },
}
</script>
<style lang="scss" scoped>
#WallImageDiv {
  background-repeat: no-repeat;
  background-position: center;
  background-size: 800px 600px;
  height: 600px;
  width: 800px;
  position: relative;
  margin: auto;
}
</style>
