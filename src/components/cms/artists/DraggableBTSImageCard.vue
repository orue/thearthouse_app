<template>
  <div class="draggable-card">
    <b-row v-show="draggable" align-v="center">
      <b-col class="col-1">
        <i class="fa fa-align-justify handle" />
      </b-col>
      <b-col class="col-2">
        <b-img :src="frontEndThumbUrl" thumbnail fload rounded="0" />
      </b-col>
      <b-col class="col-8">
        <span class="title">
          <b-badge pill variant="warning">{{ orderId }}</b-badge> </b-badge>
          {{ caption }}
        </span>
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "DraggableBTSImageCard",
  props: {
    btsImage: { type: Object, required: true },
    idx: { type: Number, required: true },
    draggable: { type: Boolean, required: true },
  },
  data() {
    return { selected: false }
  },
  computed: {
    frontEndThumbUrl() {
      return this.btsImage.frontEndThumbUrl
    },
    caption() {
      return this.btsImage.caption
    },
    artistName() {
      return this.btsImage.artistName
    },
    orderId() {
      return this.btsImage.orderId || 0
    },
  },
}
</script>

<style lang="scss" scoped>
img {
  width: 80px;
  height: 80px;
  border-radius: 100%;
}
.draggable-card {
  cursor: move;
}
</style>
