<template>
  <div class="row">
    <!-- Viewing room wall-->
    <div class="col-12">
      <div v-show="loadingImage" class="circle-loader-container">
        <div class="circle-loader" />
      </div>

      <b-form-group v-show="!loadingImage">
        <div ref="WallImageDiv" class="WallImageDiv" :style="{ backgroundImage: 'url(' + selectedWallImage.imageUrl + ')' }">
          <DraggableImage
            :key="draggableImageKey"
            :src="selectedArtworkImage.imageUrl || ''"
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
        <h5 class="text-uppercase text-center">Select room</h5>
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
        <ImageSelectorModal
          v-show="loggedIn"
          :key="userWall.name"
          :wall="userWall"
          :modal-button-text="hasUserWall ? 'Edit your room' : 'Upload your room'"
          @wallChanged="WallChanged"
        />
        <nuxt-link v-show="!loggedIn" to="/login" class="btn text-primary">
          <i class="fas fa-upload" />Upload your room
        </nuxt-link>
        <a v-show="hasUserWall" href="#" class="btn text-primary" @click="DeleteUserWall">
          <i class="fas fa-trash-alt" /> Remove your room
        </a>
        <a href="#" class="btn text-primary" @click="saveImageOnWall"> <i class="fas fa-download" /> Save & Download </a>
      </div>
    </div>
    <div class="col-1 d-flex align-items-stretch" />
    <a id="downloadImage" download hidden />
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex"
import DraggableImage from "./DraggableImage"
import ImageSelectorModal from "./ImageSelectorModal"
import messages from "@/mixins/Messages"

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
      currentPosition: {},
      loadingImage: true,
    }
  },
  computed: {
    ...mapState({
      walls: (state) => {
        return state.frontEnd.viewingRoom.walls || []
      },
      userId: (state) => {
        return state.user.user.id || ""
      },
      user: (state) => {
        return state.user.user || {}
      },
      selectedWallImage: (state) => {
        return state.frontEnd.viewingRoom.wall
      },
    }),
    ...mapGetters({ userWall: "user/userWall" }),
    loggedIn() {
      return this.user.id && this.user.anonymous !== true
    },
    defaultWall() {
      return this.walls[0] || {}
    },
    hasUserWall() {
      return Boolean(this.userWall && this.userWall.imageUrl)
    },
    selectedArtworkImage() {
      const primaryImage = this.artwork.images[0]
      return primaryImage
    },
    artworkAspectRatio() {
      return this.artwork.width / this.artwork.height
    },
    pixelsPerInch() {
      return this.wallImageDivWidth / this.selectedWallImage.wallDimensions.width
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
    draggableImageKey() {
      if (this.userWall.wallDimensions)
        return `${this.artwork.slug}_${this.userWall.wallDimensions.height}_${this.userWall.wallDimensions.width}`
      else return this.artwork.slug
    },
  },
  watch: {
    async userWall(newWall) {
      if (newWall.name) {
        console.log("viewingRoom: new userWall", { newWall })
        await this.SelectWall(newWall)
      }
    },
  },
  mounted() {
    this.refreshRelativeDimensions(true)
  },
  methods: {
    async SelectWall(image) {
      this.loadingImage = true
      await this.$store.dispatch("frontEnd/viewingRoom/selectWall", image)
      await this.RefreshWall()
      this.loadingImage = false
    },
    RefreshWall() {
      this.loadingImage = true
      this.$nextTick().then(() => {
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
    async refreshRelativeDimensions(reCenterImage) {
      this.loadingImage = true
      const wallImageHeight = this.selectedWallImage.imageDimensions.height
      const wallImageWidth = this.selectedWallImage.imageDimensions.width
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
      this.loadingImage = false
    },
    async saveImageOnWall() {
      this.loadingImage = true
      let wallImage, artworkImageOnScreen, wallImageExtension, targetImageName, targetImageUrl
      try {
        wallImage = {
          imageUrl: this.selectedWallImage.imageUrl,
          widthOnScreen: this.wallImageDivWidth,
          heightOnScreen: this.wallImageDivHeight,
          absoluteWidth: this.selectedWallImage.imageDimensions.width,
          absoluteHeight: this.selectedWallImage.imageDimensions.height,
        }
        artworkImageOnScreen = {
          imageUrl: this.selectedArtworkImage.imageUrl,
          width: this.artworkWidthOnScreen,
          height: this.artworkHeightOnScreen,
          x: this.currentPosition.left < 0 ? 0 : this.currentPosition.left,
          y: this.currentPosition.top < 0 ? 0 : this.currentPosition.top,
          clip: this.currentPosition.clip,
        }
        wallImageExtension = this.selectedWallImage.imageUrl.split(".").pop()
        targetImageName = `${this.artistName}-${this.artwork.slug}-${this.selectedWallImage.name}.${wallImageExtension}`
        targetImageUrl = this.userId ? `viewingRoom/${this.userId}/${targetImageName}` : `viewingRoom/${targetImageName}`
        await this.$store.dispatch("frontEnd/viewingRoom/saveImageOnWall", {
          artworkImageOnScreen,
          wallImage,
          targetImageUrl,
        })
        await this.downloadImage(targetImageUrl, targetImageName)
      } catch (error) {
        messages.LogError(this.$axios, "viewingRoom saveImageOnWall error", error, {
          wallImage,
          artworkImageOnScreen,
          wallImageExtension,
          targetImageName,
          targetImageUrl,
        })
        this.$snotify.error(error.message)
      }
      this.loadingImage = false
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
          messages.LogError(this.$axios, "viewingRoom downloadImage error", error, { targetImageName, targetImageUrl })
          this.$snotify.error(error.message)
        })
    },
    imageMoved(position) {
      this.currentPosition = position
    },
    async WallChanged(image) {
      console.log("viewingRoom index WallChanged", image)
      await this.$store.dispatch("user/selectWall", image)
      await this.SelectWall(image)
      this.$bvModal.hide("walls-modal")
    },
    async DeleteUserWall() {
      this.loadingImage = true
      try {
        await this.$store.dispatch("user/deleteUserWall")
        this.SelectWall(this.defaultWall)
        this.$snotify.success("Successfully deleted your wall data")
      } catch (error) {
        messages.LogError(this.$axios, "viewingRoom saveImageOnWall error", error, {})
        this.$snotify.error("An error occurred when deleting your wall data")
      }
      this.loadingImage = false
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
