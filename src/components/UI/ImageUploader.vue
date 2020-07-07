<template>
  <b-form-group horizontal :label="title">
    <dropzone id="dropzone" ref="dropzone" :options="dropzoneOptions" :destroy-dropzone="true" />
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
    imageUrls: {
      type: Array,
      required: false,
      default() {
        return []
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
        thumbnailWidth: 120,
        thumbnailHeight: 120,
        addRemoveLinks: false,
        acceptedFiles: ".jpg, .jpeg, .png",
        dictDefaultMessage: `<p class='text-default'><i class='fa fa-cloud-upload mr-2'></i> Drag Images or Click Here</p>
          <p class="form-text">Allowed Files: .jpg, .jpeg, .png</p>
          `,
      },
    }
  },

  mounted() {
    const dropZone = this.$refs.dropzone.dropzone
    this.imageUrls.forEach((imageUrl) => {
      const imageName = imageUrl.split("/").pop()
      const mockFile = { name: imageName, type: "image/png", size: 123 }
      dropZone.options.addedfile.call(dropZone, mockFile)
      dropZone.options.thumbnail.call(dropZone, mockFile, imageUrl)
    })
  },
  methods: {
    async afterComplete(upload) {
      var imageName = uuid.v1()
      this.isLoading = true
      try {
        let file = upload
        var metadata = {
          contentType: "image/png",
        }
        var storageRef = firebase.storage().ref()
        var imageRef = storageRef.child(`images/${imageName}.png`)
        await imageRef.put(file, metadata)
        var downloadURL = await imageRef.getDownloadURL()
        this.images.push({ src: downloadURL })
      } catch (error) {
        console.log(error)
      }
      this.$refs.imgDropZone.removeFile(upload)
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
