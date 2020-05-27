<template>
  <client-only placeholder="Loading...">
    <div class="editor">
      <custom-menu-bar :editor="editor" />

      <editor-content class="editor__content" :editor="editor" />
    </div>
  </client-only>
</template>

<script>
import { Editor, EditorContent } from "tiptap"
import CustomMenuBar from "@/components/UI/Editor/CustomMenuBar"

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
  Image,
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
  },
  data() {
    return {
      editor: {},
    }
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
        new Image(),
        new Italic(),
        new Strike(),
        new Underline(),
        new History(),
      ],
      content: this.value,
      onUpdate: ({ getHTML }) => {
        this.$emit("input", getHTML())
      },
    })
    this.editor.setContent(this.value)
  },
  beforeDestroy() {
    this.editor && this.editor.destroy()
  },
}
</script>

<style lang="scss" scoped></style>
