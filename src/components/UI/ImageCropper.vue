<template>
  <b-form-group horizontal :label="title">
    <div class="button-wrapper">
      <span class="button" @click="$refs.file.click()">
        <input ref="file" type="file" accept="image/*" @change="chooseImage($event)" />
        Choose Image
      </span>
    </div>
    <client-only>
      <Cropper classname="upload-example-cropper" :src="imageUrl" :stencil-props="stencilProps" @change="onChange" />
    </client-only>
    <div v-show="fileSelected" class="button-wrapper">
      <b-form-input v-model="baseFileName" @keydown.enter.prevent="() => {}" />
      <span class="button" @click="uploadImage">
        Save
      </span>
    </div>
    <client-only>
      <vue-snotify />
    </client-only>
  </b-form-group>
</template>

<script>
import { Cropper } from "vue-advanced-cropper"

export default {
  components: { Cropper },
  props: {
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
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
    aspectRatio: {
      type: Number,
      required: false,
      default() {
        return null
      },
    },
  },
  data() {
    return {
      localFileUrl: "",
      serverImageUrl: "",
      fileName: "",
      baseFileName: "",
      mimeType: "",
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
    fileExtension() {
      return this.fileName.split(".").pop()
    },
    stencilProps() {
      return { aspectRatio: this.aspectRatio }
    },
  },
  mounted() {
    if (this.originalServerImageUrl) {
      this.serverImageUrl = this.originalServerImageUrl
      this.fileName = this.serverImageUrl.split("/").pop()
      this.baseFileName = this.fileName.split(".").slice(0, -1).join(".")
    }
  },
  methods: {
    chooseImage(event) {
      const input = event.target
      // Ensure that you have a file before attempting to read it
      if (input.files && input.files[0]) {
        const selectedFile = input.files[0]
        this.localFileUrl = window.URL.createObjectURL(selectedFile)
        this.fileName = selectedFile.name
        this.baseFileName = this.fileName.split(".").slice(0, -1).join(".")
        this.mimeType = selectedFile.type
      }
    },
    onChange({ coordinates, canvas }) {
      this.canvas = canvas
    },
    uploadImage() {
      const rootUrl = "https://storage.googleapis.com"
      const targetPath = `${this.targetFolder}/${this.baseFileName}.${this.fileExtension}`

      const fireStorage = require("firebase").storage()
      const bucketName = fireStorage.ref().bucket
      const storageRef = fireStorage.ref().child(targetPath)
      console.log(`uploading image to ${targetPath}`)

      const self = this
      this.canvas.toBlob(function (blob) {
        self.localFileUrl = URL.createObjectURL(blob)
        const uploadPromise = storageRef.put(blob)
        return uploadPromise
          .then((result) => {
            if (result.state === "success") {
              const relativeImageUrl = result.metadata.ref.fullPath
              const fullImageUrl = `${rootUrl}/${bucketName}/${relativeImageUrl}`

              self.$emit("fileUploaded", fullImageUrl)

              if (self.serverImageUrl !== fullImageUrl) {
                self.serverImageUrl = fullImageUrl
                self.localFileUrl = ""
              }
              self.$snotify.success("Image saved!", {
                timeout: 2000,
                showProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
              })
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
