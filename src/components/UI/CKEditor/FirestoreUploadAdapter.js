import { getStorage, ref, uploadBytes } from "firebase/storage"

export default class FirestoreUploadAdapter {
  constructor(loader, imageFolder) {
    // CKEditor 5's FileLoader instance.
    this.loader = loader
    this.imageFolder = imageFolder

    this.rootUrl = "https://storage.googleapis.com"
    this.fireStorage = getStorage()
    this.bucketRef = ref(this.fireStorage, "")
    this.bucketName = this.bucketRef.bucket
  }

  // Starts the upload process.
  async upload() {
    return this.loader.file
      .then((file) => {
        const storage = getStorage()
        const targetPath = `${this.imageFolder}/${file.name}`
        const storageRef = ref(storage, targetPath)
        return uploadBytes(storageRef, file)
          .then((result) => {
            const relativeImageUrl = result.metadata.ref.fullPath
            const fullImageUrl = `${this.rootUrl}/${this.bucketName}/${relativeImageUrl}`
            return {
              default: fullImageUrl,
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

  //   _sendRequest() {
  //     this.storageRef.put(this.loader.file)
  //   }
}
