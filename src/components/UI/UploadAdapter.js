export default class MyUploadAdapter {
  constructor(loader) {
    // CKEditor 5's FileLoader instance.
    this.loader = loader
    this.imageFolder = JSON.parse(localStorage.imageFolder)

    this.rootUrl = "https://storage.googleapis.com"
    const firebaseConfig = process.env.firebaseConfig
    const firebase = require("firebase")
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig)
    }
    this.fireStorage = firebase.storage()
  }

  // Starts the upload process.
  upload() {
    const test = "hello"
    debugger
    return new Promise((resolve, reject) => {
      const bucketName = this.fireStorage.ref().bucket
      const storageRef = this.fireStorage.ref().child(`${this.imageFolder}/testing123.jpg`)
      debugger
      storageRef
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
