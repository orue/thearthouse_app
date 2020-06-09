<template>
  <ckeditor
    ref="ckeditor"
    v-model="editedBody"
    :editor="editor"
    :config="editorConfig"
    @onInit="onInit"
    @focus="onFocus($event)"
    @input="onEditorInput"
  />
</template>

<script>
import ClassicEditor from "@ckeditor/ckeditor5-build-classic"
import UploadAdapter from "./UploadAdapter"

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
  },

  data() {
    return {
      editor: ClassicEditor,
      editorConfig: {
        extraPlugins: [this.CustomUploadAdapter],
        extraValues: { imageFolder: this.ImageFolder },
        // The configuration of the editor.
        // plugins: [EssentialsPlugin, BoldPlugin, ItalicPlugin, Image, ParagraphPlugin],
        // toolbar: {
        //   items: ["bold", "italic", "undo", "redo"],
        // },
      },
      fireStore: null,
      editedBody: this.body ? this.body : "",
      availablePlugins: [],
      toolbarItems: [],
    }
  },
  mounted() {
    this.availablePlugins = ClassicEditor.builtinPlugins.map((plugin) => plugin.pluginName)
    const ckeditor = this.$refs.ckeditor
    const editor = ckeditor.editor
    const defaultConfig = editor.defaultConfig
    this.toolbarItems = Array.from(defaultConfig.toolbar.items)
    this.fireStore = this.$fireStorage
    localStorage.imageFolder = JSON.stringify(this.imageFolder)
  },
  methods: {
    onFocus(evt) {
      console.log(evt)
    },
    onEditorInput(newValue) {
      this.$emit("input", newValue)
    },
    onInit(test) {
      console.log("onInit")
    },
    CustomUploadAdapter(editor) {
      editor.plugins.get("FileRepository").createUploadAdapter = function (loader) {
        const imageFolder = JSON.parse(localStorage.imageFolder)
        const ua = new UploadAdapter({ ...loader, imageFolder: imageFolder })
        return ua
      }
    },
  },
}
</script>
