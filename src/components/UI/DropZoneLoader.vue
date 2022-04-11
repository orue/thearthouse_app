<template>
  <dropzone
    id="dropzone"
    ref="dropzone"
    :options="dropzoneOptions"
    :destroy-dropzone="true"
    @vdropzone-complete="afterComplete"
    @vdropzone-files-added="$emit('DropZoneStarted')"
  />
</template>

<script>
import Dropzone from "nuxt-dropzone"
import "nuxt-dropzone/dropzone.css"

export default {
  name: "DropZoneLoader",
  components: {
    Dropzone,
  },
  props: {
    value: { type: String, required: true },
    targetFolder: {
      type: String,
      required: true,
    },
    dispatchAction: {
      type: String,
      required: true,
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
        dictDefaultMessage: `<p class='text-default'><i class='fa fa-cloud-upload mr-2'></i> Drag Images or Click Here</p>
        <p class="form-text">Allowed Files: .jpg, .jpeg, .png</p>
        <p class="form-text">Max File Size: 30MB</p>`,
      },
      dropZone: undefined,
      uploading: false,
    }
  },
  computed: {
    rootStorageUrl() {
      return process.env.fileBaseUrl
    },
  },
  mounted() {
    this.dropZone = this.$refs.dropzone.dropzone
  },
  methods: {
    async checkImageDimensions(image) {
      if (Number(image.width) < 1000 || Number(image.height) < 1000) {
        throw new Error(`Image dimensions are too small: width=${image.width}; height=${image.height}`)
      }
    },
    removeFile(file) {
      this.$refs.dropzone.removeFile(file)
    },
    async afterComplete(file) {
      if (file.accepted === true) {
        const fileName = file.name
        try {
          this.uploading = true
          this.$emit("fileUploadStarted")

          var metadata = {
            contentType: file.type,
          }

          const imagePath = `${this.targetFolder}/${file.name}`
          const storage = require("firebase/app").storage()
          const storageRef = storage.ref()
          const imageRef = storageRef.child(imagePath)

          await imageRef.put(file, metadata)

          // note: rbr requested file validation be disabled,
          // if it needs to be re-enabled, be sure to also pass validation requirements as new props to this component
          // // await this.checkImageDimensions(file)

          const absoluteImagePath = `${this.rootStorageUrl}/${imagePath}`
          const thumbUrls = await this.$store.dispatch(this.dispatchAction, absoluteImagePath)

          const newImage = { fileName, imageUrl: absoluteImagePath, ...thumbUrls }
          this.uploading = false
          this.$emit("fileUploadFinished", newImage)
        } catch (error) {
          this.$emit("fileUploadError", fileName)
          this.uploading = false
          console.error(error)
        }
      }
      this.removeFile(file)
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
