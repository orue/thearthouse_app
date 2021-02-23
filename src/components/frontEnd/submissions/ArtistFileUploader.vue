<template>
  <div>
    <b-form-group horizontal :label="title">
      <b-form-file
        :id="attributeName"
        v-model="file"
        :placeholder="dynamicPlaceholder"
        :browse-text="browseText"
        drop-placeholder="Drop file here..."
        accept=".pdf"
        size="sm"
        @change="UploadFile"
      />
    </b-form-group>
  </div>
</template>

<script>
import messages from "@/mixins/Messages"

export default {
  name: "ArtistFileUploader",
  props: {
    title: { type: String, required: true },
    attributeName: { type: String, required: true },
    exhibitionSlug: { type: String, required: true },
    submissionId: { type: String, required: true },
    fileName: {
      type: String,
      required: false,
      default() {
        return undefined
      },
    },
    placeholder: {
      type: String,
      required: false,
      default() {
        return "Upload your file"
      },
    },
  },
  data() {
    return {
      file: undefined,
      fileUploadTask: undefined,
    }
  },
  computed: {
    browseText() {
      return this.fileName ? "Change" : "Browse"
    },
    dynamicPlaceholder() {
      return this.fileName ? this.fileName.split("/").pop() : this.placeholder
    },
  },
  methods: {
    UploadFile(event) {
      const attribute = event.target.id
      const file = event.target.files[0]
      const metadata = {
        contentType: "application/pdf",
      }

      const exhibitionFilePath = `exhibitions/${this.$route.params.exhibitionSlug}/`
      const submissionFilePath = `${exhibitionFilePath}submissions/${this.submissionId}`
      const targetFilePath = `${submissionFilePath}/${file.name}`

      messages.LogMessage(
        this.$axios,
        "Submission PDF UploadFile",
        {
          fileName: file.name,
          submissionId: this.submissionId,
          exhibitionFilePath,
          submissionFilePath,
          targetFilePath,
        },
        false
      )
      const fireStorage = require("firebase/app").storage()
      const uploadTask = fireStorage.ref().child(targetFilePath).put(file, metadata)

      const fileBaseUrl = process.env.fileBaseUrl
      const fullPath = `${fileBaseUrl}/${targetFilePath}`

      this.fileUploadTask = { promise: uploadTask, attribute, targetPath: fullPath }
      this.$emit("fileUploadTask", this.fileUploadTask)
    },
  },
}
</script>

<style lang="scss" scoped></style>
