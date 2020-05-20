<template>
  <div class="input-control">
    <label><slot /></label>
    <client-only placeholder="Loading Your Editor...">
      <vue-editor
        :editor-options="editorSettings"
        :rows="10"
        :max-rows="20"
        type="text"
        use-custom-image-handler
        data-vv-delay="500"
        placeholder="Enter content here"
        :value="value"
        @image-added="handleImageAdded"
        @input="$emit('input', $event)"
      />
    </client-only>
  </div>
</template>

<script>
export default {
  name: "EditorControl",
  props: {
    controlType: {
      type: String,
      default: "input",
    },
    value: {
      type: String,
      default: "",
    },
    id: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      editorSettings: {
        modules: { imageDrop: true },
      },
    }
  },

  methods: {
    handleImageAdded: function (file, Editor, cursorLocation, resetUploader) {
      const rootUrl = "https://storage.googleapis.com"
      const bucketName = this.$fireStorage.ref().bucket
      const storageRef = this.$fireStorage.ref().child(`press/${this.id}/${file.name}`)

      storageRef
        .put(file)
        .then((result) => {
          if (result.state === "success") {
            const relativeImageUrl = result.metadata.ref.fullPath
            const fullImageUrl = `${rootUrl}/${bucketName}/${relativeImageUrl}`
            Editor.insertEmbed(cursorLocation, "image", fullImageUrl)
          } else {
            console.log(result)
          }
        })
        .catch((err) => {
          console.log(err)
        })
    },
  },
}
</script>

<style lang="scss" scoped></style>
