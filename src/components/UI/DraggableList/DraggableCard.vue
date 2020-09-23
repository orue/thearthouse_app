<template>
  <div class="draggable-card all-scroll">
    <b-row align-v="center">
      <b-col class="col-1">
        <i class="ti-arrows-vertical handle" />
      </b-col>
      <b-col v-show="artwork[imageFieldName]" class="col-2">
        <b-img :src="artwork[imageFieldName]" float rounded="0" />
      </b-col>
      <b-col class="col-8">
        <b-badge v-show="showOrderNumber" pill variant="warning">{{ artwork.orderId }}</b-badge>
        <span class="title">{{ artwork[labelFieldName] }}</span>
      </b-col>
      <b-col class="col-1">
        <i v-show="showRemoveButton" class="ti-close" @click="removeAt" />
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
    imageFieldName: { type: String, required: true },
    labelFieldName: { type: String, required: true },
    showOrderNumber: { type: Boolean, required: false, default: true },
    showRemoveButton: { type: Boolean, required: false, default: true },
  },
  data() {
    return { selected: false }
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

img {
  object-fit: contain;
  height: 80px;
  width: 80px;
  border-radius: 100%;
}
</style>
