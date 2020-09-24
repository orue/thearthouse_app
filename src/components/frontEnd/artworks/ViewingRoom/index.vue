<template>
  <section>
    <b-row>
      <!-- Artwork Image selector -->
      <!-- <div class="col-1 d-flex align-items-stretch" />
      <div class="col-2 d-flex align-items-stretch">
        <ImageSelector
          v-model="selectedArtworkImage"
          :images="artworkImages"
          :title="artworkImageSelectorTitle"
          :show-remove-button="false"
        />
      </div> -->
      <div class="col-6">
        <div v-show="loadingImage" class="circle-loader" />

        <b-form-group v-show="!loadingImage">
          <div id="WallImageDiv" ref="WallImageDiv">
            <div id="WallImageDiv" ref="WallImageDiv" :style="{ backgroundImage: 'url(' + wall.imageUrl + ')' }">
              <DraggableImage
                :key="artwork.slug"
                :src="artwork.imageUrl || ''"
                :alt="artwork.title"
                :height="artworkHeightOnScreen"
                :width="artworkWidthOnScreen"
                :x="x"
                :y="y"
                :boundary-x="wallImageDivWidth - 4"
                :boundary-y="wallImageDivHeight - 4"
                @imageMoved="imageMoved"
              />
            </div>
          </div>
        </b-form-group>
        <b-button class="btn btn-ok" @click="saveImageOnWall"> Save </b-button>
      </div>
      <!-- Wall image selector -->
      <div class="col-2 d-flex align-items-stretch">
        <ImageSelector v-model="selectedWallImage" :images="walls" :title="'Room Images'" :show-remove-button="false" />
      </div>
      <div class="col-1 d-flex align-items-stretch" />
      <a id="downloadImage" download hidden />
    </b-row>
  </section>
</template>

<script>
import { mapState } from "vuex"
import DraggableImage from "./DraggableImage"
import ImageSelector from "./ImageSelector"

export default {
  name: "ViewingRoom",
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
    artworks: {
      type: Array,
      required: true,
    },
    artistName: { type: String, required: true },
  },
  data() {
    return {
      artworkHeightOnScreen: 0,
      artworkWidthOnScreen: 0,
      x: 0,
      y: 0,
      wallImageDivHeight: 600,
      wallImageDivWidth: 900,
      selectedArtworkImage: {},
      selectedWallImage: {},
      currentPosition: {},
      loadingImage: false,
    }
  },
  computed: {
    ...mapState({
      walls: (state) => {
        return state.frontEnd.artworks.walls || []
      },
      wall: (state) => {
        return state.frontEnd.artworks.wall
      },
      userId: (state) => {
        return state.user.user.id || ""
      },
    }),
    artworkAspectRatio() {
      return this.artwork.width / this.artwork.height
    },
    pixelsPerInch() {
      return this.wallImageDivWidth / this.wall.wallDimensions.width
    },
    artworkImages() {
      return this.artworks.map((a) => {
        return { imageUrl: a.thumbUrl, id: a.id }
      })
    },
    artworkImageSelectorTitle() {
      const artistName = this.artistName ? ` by ${this.artistName}` : ""
      return `Artwork${artistName}`
    },
  },
  watch: {
    selectedArtworkImage() {
      this.loadingImage = true
      this.$nextTick().then(() => {
        this.$emit("artworkChanged", this.selectedArtworkImage)
        this.$nextTick().then(() => {
          this.refreshRelativeDimensions(true)
          setTimeout(
            function () {
              this.loadingImage = false
            }.bind(this),
            1000
          )
        })
      })
    },
    selectedWallImage() {
      this.loadingImage = true
      this.$nextTick().then(() => {
        this.$emit("wallChanged", this.selectedWallImage)
        this.$nextTick().then(() => {
          this.refreshRelativeDimensions(false)
          setTimeout(
            function () {
              this.loadingImage = false
            }.bind(this),
            1000
          )
        })
      })
    },
  },
  mounted() {
    this.selectedWallImage = this.walls[0]

    if (this.artwork.images) {
      const coverImage = this.artwork.images.find((i) => i.fileName === this.artwork.coverImage)
      this.selectedArtworkImage = { coverImage, id: this.artwork.id }
    } else {
      console.error(`artwork image not found for ${this.artwork.title}`)
    }
    this.refreshRelativeDimensions(true)
  },
  methods: {
    refreshRelativeDimensions(reCenterImage) {
      const wallImageHeight = this.wall.imageDimensions.height
      const wallImageWidth = this.wall.imageDimensions.width
      const wallAspectRatio = wallImageWidth / wallImageHeight

      if (this.$refs.WallImageDiv) {
        this.$refs.WallImageDiv.height = this.wallImageDivHeight
        this.$refs.WallImageDiv.width = this.wallImageDivHeight * this.artworkAspectRatio
      }
      // set the size relative to the background wall
      this.artworkHeightOnScreen = this.artwork.height * this.pixelsPerInch
      this.artworkWidthOnScreen = this.artwork.width * this.pixelsPerInch

      if (reCenterImage) {
        this.x = (this.wallImageDivWidth - this.artworkWidthOnScreen) / 2

        const centerY = (this.wallImageDivHeight - this.artworkHeightOnScreen) / 2
        const distanceFromTop = this.wallImageDivHeight / 2 - this.artworkHeightOnScreen / 2
        const halfDistanceFromTop = distanceFromTop / 2
        this.y = centerY - halfDistanceFromTop

        this.currentPosition.left = this.x
        this.currentPosition.top = this.y
        this.currentPosition.clip = { left: 0, top: 0, right: this.artworkWidthOnScreen, bottom: this.artworkHeightOnScreen }
      }
    },
    async saveImageOnWall() {
      const artworkImageUrl = this.artwork.imageUrl
      const wallImage = {
        imageUrl: this.wall.imageUrl,
        widthOnScreen: this.wallImageDivWidth,
        heightOnScreen: this.wallImageDivHeight,
        absoluteWidth: this.wall.imageDimensions.width,
        absoluteHeight: this.wall.imageDimensions.height,
      }
      const artworkImageOnScreen = {
        imageUrl: this.artwork.imageUrl,
        width: this.artworkWidthOnScreen,
        height: this.artworkHeightOnScreen,
        x: this.currentPosition.left < 0 ? 0 : this.currentPosition.left,
        y: this.currentPosition.top < 0 ? 0 : this.currentPosition.top,
        clip: this.currentPosition.clip,
      }
      const targetImageName = `${this.artistName}-${this.artwork.slug}-${this.wall.name}.jpg`
      const targetImageUrl = this.userId ? `viewingRoom/${this.userId}/${targetImageName}` : `viewingRoom/${targetImageName}`
      await this.$store.dispatch("frontEnd/artworks/saveImageOnWall", {
        artworkImageOnScreen,
        wallImage,
        targetImageUrl,
      })
      await this.downloadImage(targetImageUrl, targetImageName)
    },
    async downloadImage(targetImageUrl, targetImageName) {
      const fireStorage = require("firebase/app").storage()
      const fileRef = fireStorage.ref().child(targetImageUrl)
      fileRef
        .getDownloadURL()
        .then(function (url) {
          var xhr = new XMLHttpRequest()
          xhr.responseType = "blob"
          xhr.onload = function (event) {
            var blob = xhr.response
          }
          xhr.open("GET", url)
          xhr.send()

          const link = document.getElementById("downloadImage")
          link.href = url
          link.setAttribute("download", targetImageName)
          link.click()
        })
        .catch(function (error) {
          console.error(error)
        })
    },
    imageMoved(position) {
      this.currentPosition = position
    },
  },
}
</script>
//
<style lang="scss" scoped>
#WallImageDiv {
  background-repeat: no-repeat;
  background-position: center;
  background-size: 900px 600px;
  height: 600px;
  width: 900px;
  position: relative;
  margin: auto;
  border: 2px solid #f5a623;
}

.circle-loader {
  background-repeat: no-repeat;
  background-position: center;
  background-size: 900px 600px;
  height: 150px;
  width: 150px;
  // border-radius: 100%;
  position: relative;
  margin: 0 auto;
  border: 2px solid #f5a623;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
