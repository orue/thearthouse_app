<template>
  <div class="draggable-card">
    <img :src="coverImageUrl" :alt="title" />
    {{ title }}
  </div>
</template>

<script>
export default {
  name: "DraggableCard",
  props: {
    artwork: { type: Object, required: true },
  },
  computed: {
    coverImageUrl() {
      return this.artwork.coverImageUrl
    },
    title() {
      return this.artwork.title
    },
  },
}
</script>

<style lang="scss" scoped></style>
