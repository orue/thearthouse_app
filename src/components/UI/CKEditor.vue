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
    const ckeditor = this.$refs.ckeditor.editor
    const defaultConfig = ckeditor.defaultConfig
    this.toolbarItems = Array.from(defaultConfig.toolbar.items)
    this.fireStore = this.$fireStorage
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
    CustomUploadAdapter(editor, otherStuff) {
      editor.plugins.get("FileRepository").createUploadAdapter = function (loader) {
        const test = "press/images/static"
        return new UploadAdapter(loader, test)
      }
    },
  },
}
</script>
