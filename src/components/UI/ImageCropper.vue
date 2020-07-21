<template>
  <div>
    <div v-show="!uploading">
      <client-only>
        <Cropper
          ref="Cropper"
          class="upload-cropper"
          :src="imageUrl"
          :stencil-props="stencilProps"
          :check-cross-origin="checkCrossOrigin"
          :check-orientation="checkOrientation"
          :cross-origin="crossOrigin"
          @change="onChange"
        />
      </client-only>
    </div>
    <div v-show="uploading" class="loader">uploading</div>

    <div class="d-flex justify-content-center">
      <b-button v-show="showChooseImageButton" variant="primary" class="float-center btn-sm" @click="$refs.file.click()">
        <input ref="file" type="file" accept="image/*" style="display: none;" @change="chooseImage($event)" />
        <i class="fa fa-folder-open btn-icon-prepend" aria-hidden="true" />
        <span>Choose Image</span>
      </b-button>
    </div>
    <div v-show="fileSelected">
      <b-input-group class="mt-3">
        <b-form-input v-model="baseFileName" @keydown.enter.prevent="() => {}" />
        <b-input-group-append>
          <b-button variant="danger" class="btn-sm btn-icon-text" @click="uploadImage">
            <i class="fa fa-upload btn-icon-prepend" aria-hidden="true" />
            <span>Save</span>
          </b-button>
        </b-input-group-append>
      </b-input-group>
    </div>
    <client-only>
      <vue-snotify />
    </client-only>
    <div class="loader" />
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
    aspectRatio: {
      type: Number,
      required: false,
      default() {
        return null
      },
    },
    showChooseImageButton: {
      type: Boolean,
      required: false,
      default() {
        return true
      },
    },
    croppedFileSuffix: {
      type: String,
      required: false,
      default() {
        return ""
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
      checkCrossOrigin: true,
      checkOrientation: false,
      crossOrigin: "Anonymous",
      uploading: false,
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
  watch: {
    originalServerImageUrl() {
      this.serverImageUrl = this.originalServerImageUrl
      this.fileName = this.serverImageUrl.split("/").pop()
      this.baseFileName = this.fileName.split(".").slice(0, -1).join(".")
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
      const targetPath = `${this.targetFolder}/${this.baseFileName}${this.croppedFileSuffix}.${this.fileExtension}`

      const fireStorage = require("firebase/app").storage()
      const bucketName = fireStorage.ref().bucket
      const storageRef = fireStorage.ref().child(targetPath)
      console.log(`uploading image to ${targetPath}`)

      const self = this
      const canvas = self.canvas
      canvas.toBlob(function (blob) {
        self.uploading = true

        self.localFileUrl = URL.createObjectURL(blob)
        const uploadPromise = storageRef.put(blob)
        return uploadPromise
          .then((result) => {
            if (result.state === "success") {
              const relativeImageUrl = result.metadata.ref.fullPath
              const fullImageUrl = `${rootUrl}/${bucketName}/${relativeImageUrl}`

              self.$store
                .dispatch("cms/artworks/createCoverImageThumbnails", {
                  imageUrl: fullImageUrl,
                  uncroppedImageUrl: self.originalServerImageUrl,
                })
                .then((coverImageUrl) => {
                  if (self.serverImageUrl !== coverImageUrl) {
                    self.serverImageUrl = coverImageUrl
                    self.localFileUrl = ""
                  }
                  self.$emit("fileUploaded", coverImageUrl)

                  self.uploading = false
                  self.$snotify.success("Image saved!", {
                    timeout: 2000,
                    showProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                  })
                })
                .catch((err) => {
                  console.error(err.message)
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
.upload-cropper {
  // border: solid 1px #eee;
  padding: 5px;
  margin-top: 10px;
  margin-bottom: 10px;
  min-width: 300px;
  width: 100%;
  height: 300px;
}

.loader {
  border: 16px solid #71c016;
  border-top: 16px solid #ffffff;
  border-radius: 50%;
  padding: 5px;
  margin-top: 10px;
  margin-bottom: 10px;
  min-width: 300px;
  width: 100%;
  height: 300px;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
