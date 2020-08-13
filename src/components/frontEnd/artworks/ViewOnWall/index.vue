<template>
  <section>
    <b-row>
      <div class="col-1 d-flex align-items-stretch" />
      <div class="col-2 d-flex align-items-stretch">
        <ImageSelector :image-urls="artworkUrls" :title="'Artwork Images'" />
      </div>
      <div class="col-6">
        <b-form-group label="View Artwork on Wall" label-align="center">
          <div id="WallImageDiv" ref="WallImageDiv">
            <div id="WallImageDiv" ref="WallImageDiv" :style="{ backgroundImage: 'url(' + wall.imageUrl + ')' }">
              <DraggableImage
                :src="artworkImageUrl"
                :alt="artwork.title"
                :height="relativeImageHeight"
                :width="relativeImageWidth"
                :x="x"
                :y="y"
              />
            </div>
          </div>
        </b-form-group>
      </div>
      <div class="col-2 d-flex align-items-stretch">
        <ImageSelector :image-urls="wallUrls" :title="'Wall Images'" />
      </div>
      <div class="col-1 d-flex align-items-stretch" />
    </b-row>
  </section>
</template>

<script>
import { mapState } from "vuex"
import DraggableImage from "./DraggableImage"
import ImageSelector from "./ImageSelector"

export default {
  name: "ViewArtworkOnWall",
  components: { DraggableImage, ImageSelector },
  props: {
    artwork: {
      type: Object,
      required: true,
    },
    currentWallName: {
      type: String,
      required: false,
      default() {
        return "615wall"
      },
    },
    walls: {
      type: Array,
      required: true,
    },
    artworks: {
      type: Array,
      required: true,
    },
  },
  data() {
    return { relativeImageHeight: 0, relativeImageWidth: 0, x: 0, y: 0 }
  },
  computed: {
    artworkImageUrl() {
      return this.artwork.images[0].imageUrl
    },
    artworkAspectRatio() {
      return this.artwork.width / this.artwork.height
    },
    pixelsPerInch() {
      // return this.wall.imageDimensions.width / this.wall.wallDimensions.width
      return 800 / this.wall.wallDimensions.width
    },
    wall() {
      return this.walls.find((wall) => {
        return wall.name == this.currentWallName
      })
    },
    wallUrls() {
      return this.walls.map((wall) => wall.imageUrl)
    },
    artworkUrls() {
      return this.artworks.map((artwork) => artwork.cmsThumbUrl)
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

    // set the size relative to the background wall
    this.relativeImageHeight = this.artwork.height * this.pixelsPerInch
    this.relativeImageWidth = this.artwork.width * this.pixelsPerInch

    // center the image
    this.x = (wallImageDivWidth - this.relativeImageWidth) / 2
    this.y = (wallImageDivHeight - this.relativeImageHeight) / 2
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
  border: 2px solid #f5a623;
}
</style>
