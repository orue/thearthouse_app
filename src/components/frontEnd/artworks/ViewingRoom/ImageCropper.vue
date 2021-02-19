<template>
  <div>
    <SizeForm :key="key" v-model="editedSize" class="pt-3" title="Wall Dimensions" :show-depth="false" />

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
          :stencil-component="stencilType"
          @change="onChange"
        />
      </client-only>
      <div class="d-flex justify-content-center p-2">
        <b-button v-show="showChooseImageButton" variant="primary" class="float-center btn-sm" @click="$refs.file.click()">
          <input ref="file" type="file" accept="image/*" style="display: none;" @change="chooseImage($event)" />
          <i class="fa fa-folder-open btn-icon-prepend" aria-hidden="true" />
          <span>{{ chooseImageButtonText }}</span>
        </b-button>
      </div>

      <div v-show="fileSelected">
        <b-input-group class="mt-3 pb-3">
          <b-form-input v-model="baseFileName" @keydown.enter.prevent="() => {}" />
          <b-input-group-append>
            <b-button variant="danger" class="btn-sm btn-icon-text" @click="uploadImage">
              <i class="fa fa-upload btn-icon-prepend" aria-hidden="true" />
              <span>{{ submitButtonText }}</span>
            </b-button>
          </b-input-group-append>
        </b-input-group>
      </div>
    </div>
    <div v-show="uploading" class="circle-loader-container">
      <div class="circle-loader" />
    </div>
  </div>
</template>

<script>
const moments = require("@/mixins/moments").default
import { Cropper, CircleStencil } from "vue-advanced-cropper"
import SizeForm from "@/components/cms/artworks/SizeForm.vue"

export default {
  components: { SizeForm, Cropper },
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
    stencilType: {
      type: String,
      required: false,
      default() {
        return "rectangle-stencil"
      },
    },
    size: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      editedSize: { height: 0, width: 0 },
      key: 0,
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
    chooseImageButtonText() {
      return this.imageUrl ? "Choose New Image" : "Choose Image"
    },
    submitButtonText() {
      return this.serverImageUrl ? "Update" : "Upload"
    },
  },
  watch: {
    originalServerImageUrl() {
      this.refreshData()
    },
    size() {
      this.refreshData()
    },
  },
  mounted() {
    this.key = this.key + 1
    this.refreshData()
  },
  methods: {
    refreshData() {
      if (this.originalServerImageUrl) {
        this.serverImageUrl = this.originalServerImageUrl
        this.fileName = this.serverImageUrl.split("/").pop()
        this.baseFileName = this.fileName.split(".").slice(0, -1).join(".").replace(/_\d+$/, "")
      }
      if (this.size) {
        this.editedSize = { ...this.size, key: this.size.key || 0 }
      }
    },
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
      if (!(this.editedSize.height > 0 && this.editedSize.width > 0)) {
        this.$snotify.error("Please enter the height and width of your room's wall.")
        return
      }
      const rootUrl = "https://storage.googleapis.com"
      const targetPath = `${this.targetFolder}/${this.baseFileName}.${this.fileExtension}`

      const fireStorage = require("firebase/app").storage()
      const bucketName = fireStorage.ref().bucket
      const storageRef = fireStorage.ref().child(targetPath)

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
                .dispatch("user/setWall", {
                  fileName: self.fileName,
                  imageUrl: fullImageUrl,
                  height: self.editedSize.height,
                  width: self.editedSize.width,
                })
                .then((image) => {
                  if (self.serverImageUrl !== fullImageUrl) {
                    self.serverImageUrl = fullImageUrl
                    self.localFileUrl = ""
                  }
                  self.uploading = false
                  self.$snotify.success("Image saved!", {
                    timeout: 2000,
                    showProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                  })
                  self.$emit("fileUploaded", { imageUrl: fullImageUrl, size: self.editedSize })
                })
                .catch((err) => {
                  console.error(err.message)
                })
              self.uploading = false
              self.key = self.key + 1
            } else {
              console.error(result)
              return Promise.reject(result)
            }
          })
          .catch((err) => {
            return Promise.reject(err.message)
          })
      }, this.mimeType)
    },
  },
}
</script>

<style lang="scss" scoped>
.upload-cropper {
  padding: 5px;
  margin-top: 10px;
  margin-bottom: 10px;
  min-width: 300px;
  width: 100%;
  height: 300px;
}
.circle-loader-container {
  height: 300px;
  width: 100%;
}
.circle-loader {
  width: 120px;
  height: 120px;
  border-radius: 100%;
  position: relative;
  margin: 0 auto;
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
