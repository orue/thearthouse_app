<template>
  <b-form-group horizontal :label="title">
    <dropzone
      id="dropzone"
      ref="dropzone"
      :options="dropzoneOptions"
      :destroy-dropzone="true"
      @vdropzone-complete="afterComplete"
    />
  </b-form-group>
</template>

<script>
import Dropzone from "nuxt-dropzone"
import "nuxt-dropzone/dropzone.css"
import firebase from "firebase"
let uuid = require("uuid")

export default {
  name: "ImageUploader",
  components: {
    Dropzone,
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
        dictDefaultMessage: `<p class='text-default'><i class='fa fa-cloud-upload mr-2'></i> Drag Images or Click Here</p>
          <p class="form-text">Allowed Files: .jpg, .jpeg, .png</p>
          `,
      },
      editedImageUrls: [],
    }
  },
  computed: {
    rootStorageUrl() {
      return process.env.fileBaseUrl
    },
  },
  watch: {
    editedImageUrls(newArtworks) {
      this.$emit("input", this.editedImageUrls)
    },
  },
  mounted() {
    const dropZone = this.$refs.dropzone.dropzone
    this.value.forEach((imageUrl) => {
      this.editedImageUrls.push(imageUrl)

      if (this.showExisting) {
        const imageName = imageUrl.split("/").pop()
        const mockFile = { name: imageName, type: "image/png", size: 123 }
        dropZone.options.addedfile.call(dropZone, mockFile)
        dropZone.options.thumbnail.call(dropZone, mockFile, imageUrl, null, true)
      }
    })
  },
  methods: {
    async afterComplete(upload) {
      this.isLoading = true
      try {
        let file = upload

        const fileName = file.name
        var metadata = {
          contentType: file.type,
        }
        const imagePath = `${this.targetFolder}/${file.name}`
        var storageRef = firebase.storage().ref()
        var imageRef = storageRef.child(imagePath)

        await imageRef.put(file, metadata)
        const absoluteImagePath = `${this.rootStorageUrl}/${imagePath}`
        this.editedImageUrls.push(absoluteImagePath)
      } catch (error) {
        console.log(error)
      }
      this.$refs.dropzone.removeFile(upload)
    },
  },
}
</script>

<style>
.image-div {
  display: flex;
  margin: 25px;
}
.image {
  max-width: 250px;
  margin: 15px;
}
</style>
