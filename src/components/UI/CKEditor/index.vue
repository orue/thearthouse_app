<template>
  <b-form-group horizontal :label="title">
    <ckeditor ref="ckeditor" v-model="editedBody" :editor="editor" :config="editorConfig" @input="onEditorInput" />
  </b-form-group>
</template>

<script>
import Editor from "ckeditor5-custom-build/build/ckeditor"
import FirestoreUploadAdapter from "./FirestoreUploadAdapter"

export default {
  name: "CKEditor",

  props: {
    body: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    imageFolder: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },

  data() {
    return {
      editor: Editor,
      editorConfig: {
        extraPlugins: [this.CustomUploadAdapter],
        extraValues: { imageFolder: this.ImageFolder },
      },
      fireStore: null,
      editedBody: this.body ? this.body : "",
      availablePlugins: [],
      toolbarItems: [],
    }
  },
  created() {
    this.editorConfig.extraValues.imageFolder = this.imageFolder
  },
  mounted() {
    localStorage.imageFolder = JSON.stringify(this.imageFolder)

    //// for CKEditor debuging purposes:
    // this.availablePlugins = Editor.builtinPlugins.map((plugin) => plugin.pluginName)
    // const ckeditor = this.$refs.ckeditor
    // const editor = ckeditor.editor
    // const defaultConfig = editor.defaultConfig
    // this.toolbarItems = Array.from(defaultConfig.toolbar.items)
    // this.fireStore = this.$fireStorage
    // this.editorConfig.extraValues.imageFolder = this.imageFolder
  },
  methods: {
    onEditorInput(newValue) {
      this.$emit("input", newValue)
    },
    CustomUploadAdapter(editor) {
      const extraValues = editor.config._config.extraValues
      editor.plugins.get("FileRepository").createUploadAdapter = function (loader) {
        const imageFolder = JSON.parse(localStorage.imageFolder)
        return new FirestoreUploadAdapter(loader)
      }
    },
  },
}
</script>

<style>
.ck-editor__editable {
  min-height: 225px;
}
</style>
