export default class FirestoreUploadAdapter {
  constructor(loader, imageFolder) {
    // CKEditor 5's FileLoader instance.
    this.loader = loader
    this.imageFolder = imageFolder

    this.rootUrl = "https://storage.googleapis.com"    
    this.fireStorage = require("firebase/app").storage()

    this.bucketName = this.fireStorage.ref().bucket
  }

  // Starts the upload process.
  async upload() {
    return this.loader.file
      .then((file) => {
        const storageRef = this.fireStorage.ref().child(`${this.imageFolder}/${file.name}`)
        return storageRef
          .put(file)
          .then((result) => {
            if (result.state === "success") {
              const relativeImageUrl = result.metadata.ref.fullPath
              const fullImageUrl = `${this.rootUrl}/${this.bucketName}/${relativeImageUrl}`
              return {
                default: fullImageUrl,
              }
            } else {
              return Promise.reject(result)
            }
          })
          .catch((err) => {
            return Promise.reject(err.message)
          })
      })
      .catch((err) => {
        return Promise.reject(err.message)
      })
  }

  _sendRequest() {
    this.storageRef.put(this.loader.file)
  }
}
