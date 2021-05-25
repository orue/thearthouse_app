<template>
  <b-form-group horizontal :label="title">
    <dropzone
      id="dropzone"
      ref="dropzone"
      :disabled="maxFiles !== undefined && editedImages.length > maxFiles"
      :options="dropzoneOptions"
      :destroy-dropzone="true"
      @vdropzone-file-added="fileAdded"
      @vdropzone-complete="afterComplete"
      @vdropzone-error="fileUploadError"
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
import Dropzone from "nuxt-dropzone"
import "nuxt-dropzone/dropzone.css"
import ArtworksImageSelector from "./ArtworksImageSelector.vue"
import messages from "@/mixins/Messages"

export default {
  name: "ImageUploader",
  components: {
    Dropzone,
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
      dropzoneOptions: {
        url: "https://httpbin.org/post",
        thumbnailHeight: 120,
        createImageThumbnails: true,
        addRemoveLinks: false,
        acceptedFiles: ".jpg, .jpeg, .png",
        maxFilesize: 30,
        dictDefaultMessage: `<p class='text-default'><i class='fa fa-cloud-upload mr-2'></i>Upload up to 3 JPG or PNG files - Drag Images or Click Here to Upload. </p>
        <p class="form-text">Each file should be 1000 x 1000 pixels or larger, but no larger than 30MB.</p>
        <p class="form-text">File names should only include alphanumeric characters.</p>`,
        maxFiles: 3,
      },
      editedImages: [],
      selectedImageUrl: "",
      uploading: false,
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
      this.$emit("selectedImage", this.selectedImageUrl)
    },
  },
  mounted() {
    const dropZone = this.$refs.dropzone.dropzone
    this.value.forEach((image) => {
      this.editedImages.push(image)

      if (this.showExisting) {
        const imageName = image.imageName
        const mockFile = { name: imageName, type: "image/png", size: 123 }
        dropZone.options.addedfile.call(dropZone, mockFile)
        dropZone.options.thumbnail.call(dropZone, mockFile, image.imageUrl, null, true)
      }
    })
  },
  methods: {
    async fileAdded(file) {
      this.$emit("fileUploadStarted", file)
    },
    async fileUploadError(file, error) {
      messages.LogError(this.$axios, "ArtworksImageUploader error", error, {
        file,
        error,
        title: this.title,
        targetFolder: this.targetFolder,
        rootStorageUrl: this.rootStorageUrl,
        errorMessage: "ArtworksImageUploader error",
      })
      this.$emit("fileUploadError", { file, error })
      this.$refs.dropzone.removeFile(file)
    },
    async afterComplete(file) {
      if (file.accepted === true) {
        const fileName = file.name
        try {
          this.uploading = true
          const imagePath = `${this.targetFolder}/${file.name}`
          const storage = require("firebase/app").storage()
          const storageRef = storage.ref()
          const imageRef = storageRef.child(imagePath)

          await imageRef.put(file)
          // await this.checkImageDimensions(file)

          const absoluteImagePath = `${this.rootStorageUrl}/${imagePath}`
          const thumbUrls = await this.$store.dispatch(this.dispatchAction, absoluteImagePath)

          const newImage = { fileName, imageUrl: absoluteImagePath, ...thumbUrls } // , dropzoneFileRef: file
          this.editedImages.push(newImage)
          this.uploading = false
          this.$emit("fileUploadFinished", newImage)
        } catch (error) {
          this.$emit("fileUploadError", fileName)
          const errorMessage = `${fileName}: ${error.message}`
          this.$snotify.error(errorMessage, "", { timeout: 0, closeOnClick: true })
          messages.LogError(this.$axios, "ArtworksImageUploader - afterComplete error", error, { file })
        }
        this.$refs.dropzone.removeFile(file)
      }
    },
    removeImage(urlToRemove) {
      this.editedImages = this.editedImages.filter((image) => {
        return image.imageUrl !== urlToRemove
      })
    },
    async checkImageDimensions(image) {
      if (Number(image.width) < 1000 || Number(image.height) < 1000) {
        throw new Error(`Image dimensions are too small: width=${image.width}; height=${image.height}`)
      }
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
