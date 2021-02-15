<template>
  <div>
    <b-button variant="primary" @click="showModal"> <i class="fas fa-eye" /> Upload your wall </b-button>

    <b-modal
      id="walls-modal"
      ok-title="Select Wall"
      scrollable
      hide-backdrop
      content-class="shadow"
      title="Upload a picture of your wall"
      hide-footer
    >
      <ImageCropper
        :key="imageUrl"
        :title="'Cover Image'"
        :original-server-image-url="imageUrl"
        :target-folder="targetFolder"
        :show-choose-image-button="true"
        submit-button-text="Upload"
        :aspect-ratio="4 / 3"
        :cropped-file-suffix="'_cropped'"
        :size="size"
        @fileUploaded="updateWallImage"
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
    async updateWallImage(imageUrl) {
      console.log("fileUploaded --> updateWallImage")
      this.$emit("wallChanged", imageUrl)
    },
  },
}
</script>
