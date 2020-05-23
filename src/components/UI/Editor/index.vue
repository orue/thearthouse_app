<template>
  <client-only placeholder="Loading...">
    <div class="editor editor-squished">
      <bubble-menu :editor="editor" />
      <editor-content class="editor__content" :editor="editor" />
    </div>
  </client-only>
</template>

<script>
import { Editor, EditorContent } from "tiptap"
import BubbleMenu from "@/components/UI/Editor/BubbleMenu"
import { Heading, Bold, Italic } from "tiptap-extensions"

export default {
  components: {
    EditorContent,
    BubbleMenu,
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
      extensions: [new Heading({ levels: [1, 2, 3] }), new Bold(), new Italic()],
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
