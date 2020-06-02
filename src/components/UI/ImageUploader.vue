<template>
  <div class="fileUpload">
    {{ title }}<br />
    <input ref="fileInput" style="display: none;" type="file" @change="onFileSelected" />
    <div ref="imageDiv" class="imageDiv">
      <b-img v-show="fileSelected" :src="imageUrl" />
      <div v-show="uploading" class="loader" />
    </div>
    <br />
    <button type="button" @click="$refs.fileInput.click()">
      Select an Image ...
    </button>
    <button v-show="selectedFile" type="button" @click="onUpload">
      Upload
    </button>
    <br />
    <br />
  </div>
</template>

<script>
export default {
  name: "ImageUploader",
  props: {
    title: {
      type: String,
      required: true,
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
    viewBoxHeight: {
      type: String,
      required: false,
      default() {
        return "120px"
      },
    },
    viewBoxWidth: {
      type: String,
      required: false,
      default() {
        return "120px"
      },
    },
  },
  data() {
    return {
      uploading: false,
      selectedFile: null,
      localFileUrl: "",
      serverImageUrl: "",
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
  mounted() {
    this.$refs.imageDiv.style.height = this.viewBoxHeight
    this.$refs.imageDiv.style.width = this.viewBoxWidth
  },
  methods: {
    onFileSelected(event) {
      const selectedFile = event.target.files[0]
      if (selectedFile) {
        this.selectedFile = selectedFile
        this.localFileUrl = window.URL.createObjectURL(this.selectedFile)
        this.$emit("localFileChosen", this.localFileUrl)
      }
    },
    async onUpload(image) {
      this.uploading = true

      let message
      const targetPath = `${this.targetFolder}/${this.selectedFile.name}`
      const storageRef = this.$fireStorage.ref().child(targetPath)
      const uploadPromise = storageRef.put(this.selectedFile)

      return uploadPromise
        .then((result) => {
          if (result.state === "success") {
            this.serverImageUrl = result.metadata.ref.fullPath
            const absoluteUrl = `${process.env.fileBaseUrl}/${this.serverImageUrl}`
            this.$emit("fileUploaded", absoluteUrl)
            return result.metadata.ref.fullPath
          } else {
            return Promise.reject(result)
          }
        })
        .catch((err) => {
          return Promise.reject(err.message)
        })
        .finally(() => {
          this.uploading = false
        })
    },
  },
}
</script>

<style>
.loader {
  border: 16px solid #71c016;
  border-top: 16px solid #ffffff;
  border-radius: 50%;
  width: 120px;
  height: 120px;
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
