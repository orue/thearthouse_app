export default class MyUploadAdapter {
  constructor(loader) {
    // CKEditor 5's FileLoader instance.
    this.loader = loader
    this.imageFolder = JSON.parse(localStorage.imageFolder)

    this.rootUrl = "https://storage.googleapis.com"
    const firebaseConfig = process.env.firebaseConfig
    this.fireStorage = require("firebase").storage()

    this.bucketName = this.fireStorage.ref().bucket
    this.storageRef = this.fireStorage.ref().child(`${this.imageFolder}/testing123.jpg`)
  }

  // Starts the upload process.
  upload() {
    const test = "hello"
    return this.loader.file
      .then((file) => {
        return this.storageRef
          .put(file)
          .then((result) => {
            if (result.state === "success") {
              const relativeImageUrl = result.metadata.ref.fullPath
              const fullImageUrl = `${this.rootUrl}/${this.bucketName}/${relativeImageUrl}`
              return {
                default: fullImageUrl,
              }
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
      })
      .catch((err) => {
        console.log("loader.file catch")
        console.log(err)
        return Promise.reject(err.message)
      })
  }

  _sendRequest() {
    this.storageRef.put(this.loader.file)
  }

  // Aborts the upload process.
  abort() {
    if (this.storageRef) {
      console.log("abort")
    }
  }
}
