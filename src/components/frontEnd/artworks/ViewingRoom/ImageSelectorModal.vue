<template>
  <div>
    <a href="#" class="btn text-primary" @click="showModal"> <i class="fas fa-upload" /> {{ modalButtonText }} </a>

    <b-modal
      id="walls-modal"
      scrollable
      hide-backdrop
      content-class="shadow"
      title="Upload a picture of your wall"
      hide-footer
    >
      <ImageCropper
        :key="key"
        :title="'Cover Image'"
        :original-server-image-url="imageUrl"
        :target-folder="targetFolder"
        :show-choose-image-button="true"
        :aspect-ratio="4 / 3"
        :size="size"
        @fileUploaded="UpdateWall"
      />
    </b-modal>
  </div>
</template>

<script>
import ImageCropper from "./ImageCropper"
import { mapState } from "vuex"
export default {
  name: "ImageSelectorModal",
  components: { ImageCropper },
  props: {
    wall: { type: Object, required: true },
    modalButtonText: {
      type: String,
      required: false,
      default() {
        return "Upload your room"
      },
    },
  },
  data() {
    return {
      size: { height: 0, width: 0 },
      imageUrl: "",
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return state.user.user || {}
      },
    }),
    userId() {
      return this.user.id || "undefined"
    },
    targetFolder() {
      return `viewingRoom/${this.userId}/`
    },
    key() {
      return `${this.imageUrl}_${this.size.height}_${this.size.width}`
    },
  },
  watch: {
    wall(newWall) {
      if (newWall.name === "") {
        this.size = { height: 0, width: 0 }
        this.imageUrl = ""
      }
    },
  },
  created() {
    this.refreshWallData()
  },
  methods: {
    refreshWallData() {
      if (this.wall) {
        this.imageUrl = this.wall.imageUrl

        if (this.wall.wallDimensions) {
          this.size.height = this.wall.wallDimensions.height
          this.size.width = this.wall.wallDimensions.width
        }
      }
    },
    showModal() {
      this.$bvModal.show("walls-modal")
    },
    async UpdateWall({ imageUrl, size }) {
      this.$emit("wallChanged", { imageUrl, size })
      this.$bvModal.hide("walls-modal")
    },
  },
}
</script>
