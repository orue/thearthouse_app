<template>
  <editor-menu-bar v-slot="{ commands, isActive, focused }" :editor="editor">
    <!-- <div class="menubar is-hidden" :class="{ 'is-focused': focused }"> -->
    <div class="menubar">
      <button type="button" class="menubar__button" :class="{ 'is-active': isActive.bold() }" @click="commands.bold">
        <icon name="bold" size="small" />
      </button>

      <button type="button" class="menubar__button" :class="{ 'is-active': isActive.italic() }" @click="commands.italic">
        <icon name="italic" size="small" />
      </button>

      <button type="button" class="menubar__button" :class="{ 'is-active': isActive.strike() }" @click="commands.strike">
        <icon name="strikethrough" size="small" />
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.underline() }"
        @click="commands.underline"
      >
        <icon name="underline" size="small" />
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.paragraph() }"
        @click="commands.paragraph"
      >
        <icon name="paragraph" size="small" />
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.heading({ level: 1 }) }"
        @click="commands.heading({ level: 1 })"
      >
        H1
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.heading({ level: 2 }) }"
        @click="commands.heading({ level: 2 })"
      >
        H2
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.heading({ level: 3 }) }"
        @click="commands.heading({ level: 3 })"
      >
        H3
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.bullet_list() }"
        @click="commands.bullet_list"
      >
        <icon name="list-ul" size="large" />
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.ordered_list() }"
        @click="commands.ordered_list"
      >
        <icon name="list-ol" size="large" />
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.blockquote() }"
        @click="commands.blockquote"
      >
        <icon name="quote-right" size="large" />
      </button>

      <button type="button" class="menubar__button" @click="commands.horizontal_rule">
        <icon name="ruler-horizontal" size="large" />
      </button>

      <button type="button" class="menubar__button" @click="commands.redo">
        <icon name="redo" size="large" />
      </button>

      <button type="button" class="menubar__button" @click="commands.undo">
        <icon name="undo-alt" size="large" />
      </button>

      <button type="button" class="menubar__button" @click="showImagePrompt(commands.image)">
        image
      </button>
    </div>
  </editor-menu-bar>
</template>

<script>
import { EditorMenuBar } from "tiptap"
import Icon from "@/components/shared/Icon"

export default {
  components: {
    EditorMenuBar,
    Icon,
  },
  props: {
    editor: {
      type: Object,
      required: true,
    },
  },
  methods: {
    showImagePrompt(command) {
      const src = prompt("Enter the url of your image here")
      if (src !== null) {
        command({ src })
      }
    },
  },
}
</script>
