<template>
  <client-only placeholder="Loading...">
    <div class="editor">
      <h6>{{ title }}</h6>
      <custom-menu-bar :editor="editor" />
      <editor-content class="editor__content" :editor="editor" />
    </div>
  </client-only>
</template>

<script>
import { Editor, EditorContent } from "tiptap"
import CustomMenuBar from "@/components/UI/Editor/CustomMenuBar"
import Image from "./Image"

async function upload(file, targetFolder, storageRef) {
  let uploading = true
  const targetPath = `${targetFolder}/${file.name}`
  const storageFileRef = storageRef.child(targetPath)
  const uploadPromise = storageFileRef.put(file)
  return uploadPromise
    .then((result) => {
      if (result.state === "success") {
        const serverImageUrl = result.metadata.ref.fullPath
        console.log(serverImageUrl)
        return serverImageUrl
      } else {
        return Promise.reject(result)
      }
    })
    .catch((err) => {
      return Promise.reject(err.message)
    })
    .finally(() => {
      uploading = false
    })
}

import {
  Blockquote,
  BulletList,
  CodeBlock,
  HardBreak,
  Heading,
  HorizontalRule,
  ListItem,
  OrderedList,
  Bold,
  Italic,
  Link,
  Strike,
  Underline,
  History,
} from "tiptap-extensions"

export default {
  components: {
    EditorContent,
    CustomMenuBar,
  },
  props: {
    value: {
      type: String,
      default: "",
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
      editor: {},
      uploading: false,
    }
  },
  computed: {
    storageRef() {
      return this.$fireStorage.ref()
    },
    rootStorageUrl() {
      return process.env.fileBaseUrl
    },
  },
  watch: {
    value(val) {
      if (this.editor && val !== this.value) {
        this.editor.setContent(val, true)
      }
    },
  },
  mounted() {
    this.editor = new Editor({
      extensions: [
        new Blockquote(),
        new BulletList(),
        new CodeBlock(),
        new HardBreak(),
        new Heading({ levels: [1, 2, 3, 4, 5, 6] }),
        new HorizontalRule(),
        new ListItem(),
        new OrderedList(),
        new Link(),
        new Bold(),
        new Italic(),
        new Strike(),
        new Underline(),
        new History(),
        new Image(null, null, upload, this.rootStorageUrl, this.imageFolder, this.storageRef),
      ],
      content: this.value,
      onUpdate: ({ getHTML }) => {
        this.$emit("input", getHTML())
      },
    })
    this.editor.setContent(this.value)
  },
  beforeDestroy() {
    //todo: might want to move upload functionality here.
    this.editor && this.editor.destroy()
  },
  methods: {
    async uploadImage(selectedFile) {
      console.log("uploadImage")
    },
  },
}
</script>

<style lang="scss" scoped></style>
