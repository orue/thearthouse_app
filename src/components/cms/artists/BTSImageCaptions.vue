<template>
  <b-form-group horizontal :label="title">
    <DropZoneLoader
      v-model="dropzoneUrl"
      :target-folder="targetFolder"
      dispatch-action="cms/artists/addBTSImage"
      @fileUploadStarted="fileUploadStarted"
      @fileUploadFinished="fileUploadFinished"
      @fileUploadError="fileUploadError"
    />
    Select an image to add a caption:
    <BTSImageSelector v-model="selectedImageUrl" :images="editedImages" @removeImage="removeImage" />
    <InputControl v-model="selectedImage.caption" :title="'caption'" />
  </b-form-group>
</template>

<script>
import DropZoneLoader from "@/components/UI/DropZoneLoader"
import BTSImageSelector from "./BTSImageSelector.vue"
import InputControl from "@/components/UI/InputControl"

export default {
  name: "BTSImageCaptions",
  components: {
    DropZoneLoader,
    BTSImageSelector,
    InputControl,
  },
  props: {
    value: { type: Array, required: true },
    targetFolder: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: false,
      default() {
        return "Image Uploader"
      },
    },
  },
  data() {
    return {
      dropzoneUrl: "",
      editedImages: [],
      selectedImageUrl: "",
      selectedImage: {},
    }
  },
  computed: {
    rootStorageUrl() {
      return process.env.fileBaseUrl
    },
  },
  watch: {
    editedImages(newArtworks) {
      this.$emit("input", this.editedImages)
    },
    selectedImageUrl() {
      this.selectedImage = this.editedImages.find((i) => i.imageUrl === this.selectedImageUrl) || {}
    },
  },
  mounted() {
    this.value.forEach((image) => {
      this.editedImages.push({ ...image })
    })
  },
  methods: {
    fileUploadStarted() {
      this.uploading = true
      this.$emit("fileUploadStarted")
    },
    fileUploadFinished(newImage) {
      this.uploading = false
      this.editedImages.push(newImage)
      this.$emit("fileUploadFinished", newImage)
    },
    fileUploadError(fileName) {
      this.uploading = false
      this.$emit("fileUploadError", fileName)
    },
    removeImage(urlToRemove) {
      this.editedImages = this.editedImages.filter((image) => {
        return image.imageUrl !== urlToRemove
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.image-div {
  display: flex;
  margin: 25px;
}
.image {
  max-width: 250px;
  margin: 15px;
}
/* horizontal image selector styling */
/* todo: this style is not being applied now - the same code is copied in ImageSelector */
#SelectorContainer {
  height: 204px;
  overflow-x: auto;
  white-space: nowrap;
  display: inline-block;
  border: 2px solid #f5a623;
}
.SelectorImage {
  height: 180px;
  width: 240px;
  padding: 10px;
  margin: auto;
}
/* end horizontal image selector styling */
</style>
