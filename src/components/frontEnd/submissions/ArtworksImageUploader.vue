<template>
  <b-form-group horizontal :label="title">
    <DropZoneLoader
      v-model="dropzoneUrl"
      :target-folder="targetFolder"
      :dispatch-action="dispatchAction"
      @fileUploadStarted="fileUploadStarted"
      @fileUploadFinished="fileUploadFinished"
      @fileUploadError="fileUploadError"
    />
    <hr />
    <ArtworksImageSelector
      v-model="selectedImageUrl"
      :images="editedImages"
      :uploading="uploading"
      @removeImage="removeImage"
    />
  </b-form-group>
</template>

<script>
import DropZoneLoader from "@/components/UI/DropZoneLoader"
import ArtworksImageSelector from "./ArtworksImageSelector.vue"
import messages from "@/mixins/Messages"

export default {
  name: "ImageUploader",
  components: {
    DropZoneLoader,
    ArtworksImageSelector,
  },
  props: {
    value: { type: Array, required: true },
    targetFolder: {
      type: String,
      required: true,
    },
    showExisting: {
      type: Boolean,
      required: false,
      default() {
        return false
      },
    },
    dispatchAction: {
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
    maxFiles: {
      type: Number,
      required: false,
      default() {
        return undefined
      },
    },
  },
  data() {
    return {
      dropzoneUrl: "",
      editedImages: [],
      selectedImageUrl: "",
      uploading: false,
    }
  },
  watch: {
    editedImages(newArtworks) {
      this.$emit("input", this.editedImages)
    },
    selectedImageUrl() {
      this.$emit("selectedImage", this.selectedImageUrl)
    },
  },
  mounted() {
    this.value.forEach((image) => {
      this.editedImages.push(image)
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
    async fileUploadError(file, error) {
      this.uploading = false
      messages.LogError(this.$axios, "ArtworksImageUploader error", error, {
        file,
        error,
        title: this.title,
        targetFolder: this.targetFolder,
        rootStorageUrl: this.rootStorageUrl,
        errorMessage: "ArtworksImageUploader error",
      })
      this.$emit("fileUploadError", { file, error })
      this.removeFile(file)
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
