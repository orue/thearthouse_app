<template>
  <div class="draggable-card">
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
    </b-row>
  </div>
</template>

<script>
export default {
  name: "DraggableArtworkCard",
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
    orderId() {
      return this.artwork.orderId
    },
    label() {
      return `(${this.orderId || ""}) ${this.title}`
    },
  },
}
</script>

<style lang="scss" scoped></style>
