<template>
  <div class="draggable-card">
    <b-form-checkbox v-show="!draggable" v-model="selected" :label="title">
      <img :src="coverImageUrl" height="80" width="80" />
      {{ label }}
    </b-form-checkbox>
    <b-row v-show="draggable" align-v="center">
      <b-col class="col-1">
        <i class="fa fa-align-justify handle" />
      </b-col>
      <b-col class="col-2">
        <img :src="coverImageUrl" height="80" width="80" />
      </b-col>
      <b-col class="col-8">
        {{ label }}
      </b-col>
      <b-col class="col-1">
        <i class="fa fa-times close" @click="removeAt" />
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "ImageCard",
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
    artist() {
      return this.artwork.artist ? this.artwork.artist.name : ""
    },
    label() {
      return `${this.title} by ${this.artist}`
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
