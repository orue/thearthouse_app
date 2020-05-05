<template>
  <div class="fileUpload">
    <input ref="fileInput" style="display: none;" type="file" @change="onFileSelected" />
    <button @click="$refs.fileInput.click()">
      Pick File
    </button>
    <button v-show="selectedFile" @click="onUpload">
      Upload
    </button>
    <div class="imageDiv" style="height: 200px; width: 200px;">
      <img v-show="fileSelected" :src="selectedFileUrl" />
      <div v-show="uploading" class="loader" />
    </div>
  </div>
</template>

<script>
export default {
  name: "UploadImage",
  data() {
    return {
      fileSelected: false,
      uploading: false,
      selectedFile: null,
      selectedFileUrl: null,
    }
  },
  methods: {
    onFileSelected(event) {
      const selectedFile = event.target.files[0]
      if (selectedFile) {
        this.fileSelected = true
        this.selectedFile = selectedFile
        this.selectedFileUrl = window.URL.createObjectURL(this.selectedFile)
        console.log(this.selectedFile)
      }
    },
    async onUpload() {
      this.fileSelected = false
      this.uploading = true

      let message
      const storageRef = this.$fireStorage.ref().child(this.selectedFile.name)
      const uploadPromise = storageRef.put(this.selectedFile)

      uploadPromise
        .then((result) => {
          if (result.state === "success") {
            console.log(result.metadata.ref)
            message = `successfully uploaded to ${result.metadata.ref.fullPath}`
          } else {
            console.log(result)
            message = "upload failed - see console.log for more details"
          }
        })
        .catch((err) => {
          console.log(err)
          message = "upload failed - see console.log for more details"
        })
        .finally(() => {
          this.uploading = false
          this.fileSelected = true
          alert(message)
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
