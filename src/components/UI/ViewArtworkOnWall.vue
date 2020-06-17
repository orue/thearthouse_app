<template>
  <section class="ptb-60">
    <div id="WallImageDiv" ref="WallImageDiv">
      <DraggableImage :src="artworkImageUrl" :alt="artworkTitle" :height="relativeImageHeight" :width="relativeImageWidth" />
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
    artworkImageUrl: {
      type: String,
      required: true,
    },
    artworkTitle: {
      type: String,
      required: true,
    },
    artworkHeight: {
      type: Number,
      required: true,
    },
    artworkWidth: {
      type: Number,
      required: true,
    },
  },
  data() {
    return { relativeImageHeight: 120, relativeImageWidth: 120 }
  },
  computed: {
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
    this.relativeImageHeight = this.artworkHeight * pixelsPerInch
    this.relativeImageWidth = this.artworkWidth * pixelsPerInch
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
