<template>
  <div class="draggable-card all-scroll">
    <b-row align-v="center">
      <b-col class="col-1">
        <i class="ti-arrows-vertical handle" />
      </b-col>
      <b-col class="col-2">
        <b-img :src="coverImageUrl" thumbnail fload rounded="0" height="100" width="100" />
      </b-col>
      <b-col class="col-8">
        <span class="title">{{ label }}</span>
      </b-col>
      <b-col class="col-1">
        <i class="ti-close" @click="removeAt" />
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "DraggableCard",
  props: {
    artwork: { type: Object, required: true },
    idx: { type: Number, required: true },
    draggable: { type: Boolean, required: true },
  },
  data() {
    return { selected: false }
  },
  computed: {
    coverImageUrl() {
      return this.artwork.coverImageUrl
    },
    title() {
      return this.artwork.title
    },
    artistName() {
      return this.artwork.artistName
    },
    label() {
      return `${this.title} - ${this.artistName}`
    },
  },
  methods: {
    removeAt() {
      this.$emit("removeAt")
    },
  },
}
</script>
<style lang="scss" scoped>
.all-scroll {
  cursor: all-scroll;
}
</style>
