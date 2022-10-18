<template>
  <client-only>
    <ckeditor ref="ckeditor" v-model="editedBody" :editor="editor" :config="editorConfig" @input="onEditorInput" />
  </client-only>
</template>

<script>
let Editor
if (process.browser) {
  Editor = require("ckeditor5-custom-build/build/ckeditor")
}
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
    placeholder: {
      type: String,
      required: false,
      default() {
        return "Type the content here!"
      },
    },
    allowResizeImage: {
      type: Boolean,
      required: false,
      default: true,
    },
  },

  data() {
    return {
      editor: Editor,
      editorConfig: {
        extraPlugins: [this.CustomUploadAdapter],
        removePlugins: this.allowResizeImage ? [] : ["ImageResize"],
        extraValues: { imageFolder: this.ImageFolder },
        placeholder: this.placeholder,
        toolbar: {
          items: [
            "heading",
            "|",
            "bold",
            "italic",
            "underline",
            "fontColor",
            "|",
            "bulletedList",
            "numberedList",
            "indent",
            "outdent",
            "alignment",
            "|",
            "link",
            "imageUpload",
            "mediaEmbed",
            "insertTable",
            "blockQuote",
            "horizontalLine",
            "|",
            "undo",
            "redo",
            "htmlEmbed",
          ],
        },
        fontColor: {
          colors: [
            {
              color: "hsl(0, 0%, 0%)",
              label: "Black",
            },
            {
              color: "hsl(0, 0%, 30%)",
              label: "Dim grey",
            },
            {
              color: "hsl(0, 0%, 60%)",
              label: "Grey",
            },
            {
              color: "hsl(0, 0%, 90%)",
              label: "Light grey",
            },
            {
              color: "#DF8024",
              label: "Primary",
            },
          ],
        },
        heading: {
          options: [
            { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
            { model: "heading1", view: "h1", title: "Heading 1", class: "ck-heading_heading1" },
            { model: "heading2", view: "h2", title: "Heading 2", class: "ck-heading_heading2" },
            { model: "heading3", view: "h3", title: "Heading 3", class: "ck-heading_heading3" },
            { model: "heading4", view: "h4", title: "Heading 4", class: "ck-heading_heading4" },
          ],
        },
      },
      editedBody: this.body ? this.body : "",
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
    // this.fireStore = this.$fire.storage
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
        return new FirestoreUploadAdapter(loader, imageFolder)
      }
    },
  },
}
</script>
