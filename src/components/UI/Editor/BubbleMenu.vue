<template>
  <editor-menu-bubble v-slot="{ commands, isActive, menu }" :editor="editor" :keep-in-bounds="keepInBounds">
    <div
      class="menububble"
      :class="{ 'is-active': menu.isActive }"
      :style="`left: ${menu.left}px; bottom: ${menu.bottom}px;`"
    >
      <button type="button" class="menububble__button" :class="{ 'is-active': isActive.bold() }" @click="commands.bold()">
        <i class="fa fa-bold" />
      </button>
      <button
        type="button"
        class="menububble__button"
        :class="{ 'is-active': isActive.italic() }"
        @click="commands.italic()"
      >
        italic
      </button>
      <button
        type="button"
        class="menububble__button"
        :class="{ 'is-active': isActive.heading({ level: 1 }) }"
        @click="commands.heading({ level: 1 })"
      >
        H1
      </button>
      <button
        type="button"
        class="menububble__button"
        :class="{ 'is-active': isActive.heading({ level: 2 }) }"
        @click="commands.heading({ level: 2 })"
      >
        H2
      </button>
      <button
        type="button"
        class="menububble__button"
        :class="{ 'is-active': isActive.heading({ level: 3 }) }"
        @click="commands.heading({ level: 3 })"
      >
        H3
      </button>
      <button
        type="button"
        class="menububble__button"
        :class="{ 'is-active': isActive.strike() }"
        @click="commands.strike()"
      >
        strike
      </button>
      <button
        type="button"
        class="menububble__button"
        :class="{ 'is-active': isActive.underline() }"
        @click="commands.underline()"
      >
        underline
      </button>
    </div>
  </editor-menu-bubble>
</template>

<script>
import { EditorMenuBubble } from "tiptap"

export default {
  components: {
    EditorMenuBubble,
  },
  props: {
    editor: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      keepInBounds: true,
    }
  },
}
</script>
