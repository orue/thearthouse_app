export default class MyUploadAdapter {
  constructor(loader) {
    // CKEditor 5's FileLoader instance.
    this.loader = loader
    this.imageFolder = loader.imageFolder
    this.rootUrl = "https://storage.googleapis.com"

    const firebaseConfig = process.env.firebaseConfig
    const firebase = require("firebase")
    // firebase.initializeApp(firebaseConfig)

    debugger

    // this.bucketName = this.$fireStorage.ref().bucket
    // this.storageRef = this.$fireStorage.ref().child(`${imageFolder}/${loader.file.name}`)
  }

  // Starts the upload process.
  upload() {
    return new Promise((resolve, reject) => {
      this.storageRef
        .put(this.loader.file)
        .then((result) => {
          if (result.state === "success") {
            const relativeImageUrl = result.metadata.ref.fullPath
            const fullImageUrl = `${this.rootUrl}/${this.bucketName}/${relativeImageUrl}`
            return fullImageUrl
          } else {
            console.log(result)
            return Promise.reject(result)
          }
        })
        .catch((err) => {
          console.log(err)
          return Promise.reject(err.message)
        })
    })
  }

  // Aborts the upload process.
  abort() {
    if (this.storageRef) {
      console.log("abort")
    }
  }
}
