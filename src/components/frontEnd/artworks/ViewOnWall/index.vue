<template>
  <section>
    <b-row>
      <div class="col-1 d-flex align-items-stretch" />
      <div class="col-2 d-flex align-items-stretch">
        <ImageSelector
          v-model="selectedArtworkImage"
          :images="artworkImages"
          :title="'Artwork Images'"
          :show-remove-button="false"
        />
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
        <ImageSelector
          v-model="selectedWallImage"
          :images="wallImageUrls"
          :title="'Wall Images'"
          :show-remove-button="false"
        />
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
  components: { ImageSelector, DraggableImage },
  props: {
    artwork: {
      type: Object,
      required: true,
    },
    currentWallName: {
      type: String,
      required: false,
      default() {
        return "default"
      },
    },
    walls: {
      type: Array,
      required: true,
    },
    artworkImages: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      relativeImageHeight: 0,
      relativeImageWidth: 0,
      x: 0,
      y: 0,
      wallImageDivHeight: 600,
      wallImageDivWidth: 800,
      selectedArtworkImage: {},
      selectedWallImage: this.walls.find((wall) => {
        return wall.name == this.currentWallName
      }),
    }
  },
  computed: {
    artworkImageUrl() {
      if (this.artwork.coverImage && this.artwork.images) {
        return this.artwork.images.find((i) => i.fileName === this.artwork.coverImage).imageUrl
      } else {
        debugger
        return ""
      }
    },
    artworkAspectRatio() {
      return this.artwork.width / this.artwork.height
    },
    pixelsPerInch() {
      return this.wallImageDivWidth / this.wall.wallDimensions.width
    },
    wall() {
      return this.walls.find((wall) => {
        return wall.name == this.currentWallName
      })
    },
    wallImageUrls() {
      return this.walls.map((w) => w.imageUrl)
    },
  },
  watch: {
    selectedArtworkImage() {
      this.$emit("artworkChanged", this.selectedArtworkImage)
      this.refreshRelativeDimensions()
    },
  },
  mounted() {
    this.refreshRelativeDimensions()
  },
  methods: {
    refreshRelativeDimensions() {
      const wallImageHeight = this.wall.imageDimensions.height
      const wallImageWidth = this.wall.imageDimensions.width
      const wallAspectRatio = wallImageWidth / wallImageHeight

      this.$refs.WallImageDiv.height = this.wallImageDivHeight
      this.$refs.WallImageDiv.width = this.wallImageDivHeight * this.artworkAspectRatio

      // set the size relative to the background wall
      this.relativeImageHeight = this.artwork.height * this.pixelsPerInch
      this.relativeImageWidth = this.artwork.width * this.pixelsPerInch

      // center the image
      this.x = (this.wallImageDivWidth - this.relativeImageWidth) / 2
      this.y = (this.wallImageDivHeight - this.relativeImageHeight) / 2
    },
  },
}
</script>
//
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
