<template>
  <div class="row">
    <!-- Viewing room wall-->
    <div class="col-12">
      <div v-show="loadingImage" class="circle-loader-container">
        <div class="circle-loader" />
      </div>

      <b-form-group v-show="!loadingImage">
        <div ref="WallImageDiv" class="WallImageDiv" :style="{ backgroundImage: 'url(' + wall.imageUrl + ')' }">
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
      </b-form-group>
      <!-- Walls -->
      <div v-show="hasUserWall" class="fluid p-4 bg-light">
        <b-row>
          <b-col>
            <b-img
              thumbnail
              center
              :src="defaultWall.imageUrl"
              :class="defaultWall.imageUrl === selectedWallImage.imageUrl ? 'SelectedImage' : ''"
              width="160px"
              height="120px"
              @click="SelectWall(defaultWall)"
            />
          </b-col>
          <b-col>
            <b-img
              thumbnail
              center
              :src="userWall.imageUrl"
              :class="userWall.imageUrl === selectedWallImage.imageUrl ? 'SelectedImage' : ''"
              width="160px"
              height="120px"
              @click="SelectWall(userWall)"
            />
          </b-col>
        </b-row>
      </div>

      <!-- button row -->
      <div class="row b-flex justify-content-around p-2">
        <ImageSelectorModal :key="userWall.name" :wall="userWall" @wallChanged="WallChanged" />
      </div>
      <div class="row b-flex justify-content-around p-2">
        <b-button variant="primary" @click="saveImageOnWall"> <i class="fas fa-download" /> Save & Download </b-button>
      </div>
      <div v-show="hasUserWall" class="row b-flex justify-content-around p-2">
        <b-button variant="primary" @click="DeleteUserWall"> <i class="fas fa-download" /> Clear Wall </b-button>
      </div>
    </div>
    <div class="col-1 d-flex align-items-stretch" />
    <a id="downloadImage" download hidden />
  </div>
</template>

<script>
import { mapState } from "vuex"
import DraggableImage from "./DraggableImage"
import ImageSelectorModal from "./ImageSelectorModal"

export default {
  name: "ViewingRoom",
  components: { DraggableImage, ImageSelectorModal },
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
      user: (state) => {
        return state.user.user || {}
      },
    }),
    defaultWall() {
      return this.walls[0] || {}
    },
    userWall() {
      return this.user.wall || {}
    },
    hasUserWall() {
      return this.userWall && this.userWall.imageUrl
    },
    artworkAspectRatio() {
      return this.artwork.width / this.artwork.height
    },
    pixelsPerInch() {
      return this.wallImageDivWidth / this.wall.wallDimensions.width
    },
    artworkImages() {
      return this.artworks.map((a) => {
        return { imageUrl: a.thumbUrl, id: a.id, url: `${a.url}/preview` }
      })
    },
    artworkImageSelectorTitle() {
      const artistName = this.artistName ? ` by ${this.artistName}` : ""
      return `Artwork${artistName}`
    },
  },
  mounted() {
    this.selectedWallImage = this.defaultWall

    if (this.artwork.images) {
      const coverImage = this.artwork.images.find((i) => i.fileName === this.artwork.coverImage)
      const selectedArtworkImage = { coverImage, id: this.artwork.id }
      this.$emit("artworkChanged", selectedArtworkImage)
    } else {
      console.error(`artwork image not found for ${this.artwork.title}`)
    }
    this.refreshRelativeDimensions(true)
  },
  methods: {
    SelectWall(image) {
      this.selectedWallImage = image
      this.RefreshWall()
    },
    RefreshWall() {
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
    WallChanged({ imageUrl, size }) {
      console.log("viewingRoom index WallChanged", { imageUrl, size })
      this.$emit("wallChanged", this.selectedWallImage)
    },
    async DeleteUserWall() {
      try {
        await this.$store.dispatch("user/deleteUserWall")
        this.SelectWall(this.defaultWall)
        this.$snotify.success("Successfully deleted your wall data")
      } catch (error) {
        console.error(error)
        this.$snotify.error("An error occurred when deleting your wall data")
      }
    },
  },
}
</script>
//
<style lang="scss" scoped>
.WallImageDiv {
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  // background-size: 900px 600px;
  width: 900px;
  height: 600px;
  position: relative;
  margin: auto;
  border: 2px solid #f5a623;
}

.circle-loader-container {
  height: 600px;
  width: 900px;
  border: 2px solid #f5a623;
  background-position: center;
  margin: 0 auto;
}

.circle-loader {
  background-repeat: no-repeat;
  height: 100px;
  width: 100px;
  position: relative;
  top: 112px; // exact center = 225; image by default is half way up from the center, so 112
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.SelectedImage {
  border: 2px solid black;
}
</style>
