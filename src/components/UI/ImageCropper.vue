<template>
  <div class="upload-example">
    <div class="button-wrapper">
      <span class="button" @click="$refs.file.click()">
        <input ref="file" type="file" accept="image/*" @change="chooseImage($event)" />
        Choose Image
      </span>
    </div>
    <Cropper classname="upload-example-cropper" :src="imageUrl" @change="onChange" />
    <div class="button-wrapper">
      <span class="button" @click="uploadImage">
        Upload Image
      </span>
    </div>
  </div>
</template>

<script>
import { Cropper } from "vue-advanced-cropper"

export default {
  components: { Cropper },
  props: {
    targetFolder: {
      type: String,
      required: true,
    },
    originalServerImageUrl: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
  data() {
    return {
      uploading: false,
      selectedFile: null,
      localFileUrl: "",
      serverImageUrl: "",
      fileName: "",
      mimeType: "",
      coordinates: {},
      canvas: null,
    }
  },
  computed: {
    fileSelected() {
      if (this.serverImageUrl) {
        return true
      } else if (this.localFileUrl) {
        if (this.uploading) {
          return false
        } else {
          return true
        }
      } else {
        return false
      }
    },
    imageUrl() {
      if (this.localFileUrl) {
        return this.localFileUrl
      } else if (this.serverImageUrl) {
        return this.serverImageUrl
      } else {
        return ""
      }
    },
    rootStorageUrl() {
      return process.env.fileBaseUrl
    },
  },
  created() {
    if (this.originalServerImageUrl) {
      this.serverImageUrl = this.originalServerImageUrl
    }
  },
  methods: {
    chooseImage(event) {
      // Reference to the DOM input element
      var input = event.target
      // Ensure that you have a file before attempting to read it
      if (input.files && input.files[0]) {
        this.selectedFile = input.files[0]
        this.localFileUrl = window.URL.createObjectURL(this.selectedFile)
        const file = input.files[0]
        this.fileName = input.files[0].name
        this.mimeType = input.files[0].type
      }
    },
    onChange({ coordinates, canvas }) {
      this.coordinates = coordinates
      this.canvas = canvas
    },
    uploadImage() {
      const rootUrl = "https://storage.googleapis.com"
      const targetPath = `${this.targetFolder}/${this.fileName}`

      const fireStorage = require("firebase").storage()
      const bucketName = fireStorage.ref().bucket
      const storageRef = fireStorage.ref().child(targetPath)
      console.log(`uploading image to ${targetPath}`)
      const self = this

      this.canvas.toBlob(function (blob) {
        const localFileUrl = URL.createObjectURL(blob)
        const uploadPromise = storageRef.put(blob)
        return uploadPromise
          .then((result) => {
            if (result.state === "success") {
              const relativeImageUrl = result.metadata.ref.fullPath
              const fullImageUrl = `${rootUrl}/${bucketName}/${relativeImageUrl}`
              self.$emit("fileUploaded", fullImageUrl)
              self.serverImageUrl = fullImageUrl
            } else {
              console.log("not success")
              console.log(result)
              return Promise.reject(result)
            }
          })
          .catch((err) => {
            console.log("storageRef.put catch")
            console.log(err)
            return Promise.reject(err.message)
          })
      }, this.mimeType)
    },
    // async UploadFile(fileData, fileName) {
    //   const storageRef = this.fireStorage.ref().child(`${this.imageFolder}/${file.name}`)
    //   return storageRef
    //     .put(file)
    //     .then((result) => {
    //       if (result.state === "success") {
    //         const relativeImageUrl = result.metadata.ref.fullPath
    //         const fullImageUrl = `${this.rootUrl}/${this.bucketName}/${relativeImageUrl}`
    //         return {
    //           default: fullImageUrl,
    //         }
    //       } else {
    //         console.log("not success")
    //         console.log(result)
    //         return Promise.reject(result)
    //       }
    //     })
    //     .catch((err) => {
    //       console.log("storageRef.put catch")
    //       console.log(err)
    //       return Promise.reject(err.message)
    //     })
    // },
  },
}
</script>

<style lang="scss" scoped>
.upload-example-cropper {
  border: solid 1px #eee;
  height: 300px;
  width: 100%;
}

.button-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 17px;
}

.button {
  color: white;
  font-size: 16px;
  padding: 10px 20px;
  background: #3fb37f;
  cursor: pointer;
  transition: background 0.5s;
}

.button:hover {
  background: #38d890;
}

.button input {
  display: none;
}
</style>
