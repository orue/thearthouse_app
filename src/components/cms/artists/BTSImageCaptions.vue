<template>
  <b-form-group horizontal :label="title">
    <dropzone
      id="dropzone"
      ref="dropzone"
      :options="dropzoneOptions"
      :destroy-dropzone="true"
      @vdropzone-complete="afterComplete"
    />
    Select an image to add a caption:
    <BTSImageSelector v-model="selectedImageUrl" :images="editedImages" @removeImage="removeImage" />
    <InputControl v-model="selectedImage.caption" :title="'caption'" />
  </b-form-group>
</template>

<script>
import Dropzone from "nuxt-dropzone"
import "nuxt-dropzone/dropzone.css"
import BTSImageSelector from "./BTSImageSelector.vue"
import InputControl from "@/components/UI/InputControl"

export default {
  name: "BTSImageCaptions",
  components: {
    Dropzone,
    BTSImageSelector,
    InputControl,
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
    const dropZone = this.$refs.dropzone.dropzone
    this.value.forEach((image) => {
      this.editedImages.push({ ...image })

      if (this.showExisting) {
        const imageName = image.imageName
        const mockFile = { name: imageName, type: "image/png", size: 123 }
        dropZone.options.addedfile.call(dropZone, mockFile)
        dropZone.options.thumbnail.call(dropZone, mockFile, image.imageUrl, null, true)
      }
    })
  },
  methods: {
    async afterComplete(file) {
      if (file.accepted === true) {
        this.isLoading = true
        try {
          const fileName = file.name
          var metadata = {
            contentType: file.type,
          }
          const imagePath = `${this.targetFolder}/${file.name}`
          const storage = require("firebase/app").storage()
          const storageRef = storage.ref()
          const imageRef = storageRef.child(imagePath)

          await imageRef.put(file, metadata)
          const absoluteImagePath = `${this.rootStorageUrl}/${imagePath}`
          const frontEndThumbUrl = await this.$store.dispatch("cms/artists/addBTSImage", absoluteImagePath)

          const newImage = { fileName: fileName, imageUrl: absoluteImagePath, frontEndThumbUrl }
          this.editedImages.push(newImage)
        } catch (error) {
          console.error(error)
        }
        this.$refs.dropzone.removeFile(file)
      }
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
