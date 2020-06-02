<template>
  <editor-menu-bar v-slot="{ commands, isActive, getMarkAttrs }" :editor="editor">
    <div class="menubar">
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
        :class="{ 'is-active': isActive.heading({ level: 4 }) }"
        @click="commands.heading({ level: 4 })"
      >
        H4
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.heading({ level: 5 }) }"
        @click="commands.heading({ level: 5 })"
      >
        H5
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.heading({ level: 6 }) }"
        @click="commands.heading({ level: 6 })"
      >
        H6
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.bullet_list() }"
        @click="commands.bullet_list"
      >
        <icon name="list-ul" size="small" />
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.ordered_list() }"
        @click="commands.ordered_list"
      >
        <icon name="list-ol" size="small" />
      </button>

      <button
        type="button"
        class="menubar__button"
        :class="{ 'is-active': isActive.blockquote() }"
        @click="commands.blockquote"
      >
        <icon name="quote-right" size="small" />
      </button>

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

      <button type="button" class="menubar__button" @click="commands.horizontal_rule">
        <icon name="ruler-horizontal" size="small" />
      </button>

      <button type="button" class="menubar__button" @click="showImagePrompt(commands.image)">
        <icon name="image" size="small" />
      </button>

      <form v-if="linkMenuIsActive" class="menubar__button" @submit.prevent="setLinkUrl(commands.link, linkUrl)">
        <input
          ref="linkInput"
          v-model="linkUrl"
          class="menubar__input"
          type="text"
          placeholder="https://"
          @keydown.esc="hideLinkMenu"
        />
        <button class="menubar__button" type="button" @click="setLinkUrl(commands.link, null)">
          <icon name="remove" />
        </button>
      </form>

      <template v-else>
        <button
          class="menubar__button"
          :class="{ 'is-active': isActive.link() }"
          @click="showLinkMenu(getMarkAttrs('link'))"
        >
          <span>{{ isActive.link() ? " Update Link " : " Add Link " }}</span>
          <!-- <icon name="link" /> -->
        </button>
      </template>

      <!-- <button type="button" class="menubar__button" @click="commands.undo">
        <icon name="undo" size="small" />
      </button>

      <button type="button" class="menubar__button" @click="commands.redo">
        <icon name="repeat" size="small" />
      </button> -->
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
  data() {
    return {
      linkUrl: null,
      linkMenuIsActive: false,
    }
  },
  methods: {
    showImagePrompt(command) {
      const src = prompt("Enter the url of your image here")
      if (src !== null) {
        command({ src })
      }
    },
    showLinkMenu(attrs) {
      this.linkUrl = attrs.href
      this.linkMenuIsActive = true
      this.$nextTick(() => {
        this.$refs.linkInput.focus()
      })
    },
    hideLinkMenu() {
      this.linkUrl = null
      this.linkMenuIsActive = false
    },
    setLinkUrl(command, url) {
      command({ href: url })
      this.hideLinkMenu()
    },
  },
}
</script>
