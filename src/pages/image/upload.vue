<template>
  <div class="fileUpload">
    <input ref="fileInput" style="display: none;" type="file" @change="onFileSelected" />
    <button @click="$refs.fileInput.click()">
      Pick File
    </button>
    <button v-show="selectedFile" @click="onUpload">
      Upload
    </button>
    <img :src="selectedFileUrl" style="height: 200px; width: 200px;" />
  </div>
</template>

<script>
export default {
  name: "UploadImage",
  data() {
    return {
      selectedFile: null,
      selectedFileUrl: null,
    }
  },
  methods: {
    onFileSelected(event) {
      const selectedFile = event.target.files[0]
      if (selectedFile) {
        this.selectedFile = selectedFile
        this.selectedFileUrl = window.URL.createObjectURL(this.selectedFile)
        console.log(this.selectedFile)
      }
    },
    async onUpload() {
      const storageRef = this.$fireStorage.ref().child(this.selectedFile.name)
      storageRef
        .put(this.selectedFile)
        .then((result) => {
          if (result.state === "success") {
            console.log(result.metadata.ref)
            alert(`successfully uploaded to ${result.metadata.ref.fullPath}`)
          } else {
            console.log(result)
            alert("upload failed - see console.log for more details")
          }
        })
        .catch((err) => {
          console.log(err)
        })
    },
  },
}
</script>
