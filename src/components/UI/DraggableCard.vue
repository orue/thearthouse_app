<template>
  <div class="draggable-card">
    <i class="fa fa-align-justify handle" />
    <img :src="coverImageUrl" height="100" width="100" :alt="title" />
    {{ title }}
    <i class="fa fa-times close" @click="removeAt" />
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
  methods: {
    removeAt() {
      this.$emit("removeAt")
    },
  },
}
</script>

<style lang="scss" scoped></style>
