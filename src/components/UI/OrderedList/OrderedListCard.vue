<template>
  <div class="draggable-card">
    <b-row align-v="center">
      <b-col class="col-1">
        <i class="fa fa-align-justify handle" />
      </b-col>
      <b-col class="col-2">
        <b-img :src="imageUrl" thumbnail float rounded="0" :style="{ height: cardHeight + 'px' }" />
      </b-col>
      <b-col class="col-8">
        <span class="title">
          <b-badge pill variant="warning">{{ orderId }}</b-badge>
          {{ label }}
        </span>
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "OrderedListCard",
  props: {
    obj: { type: Object, required: true },
    imageFieldName: {
      type: String,
      required: false,
      default() {
        return "cmsThumbUrl"
      },
    },
    labelFieldName: {
      type: String,
      required: false,
      default() {
        return "title"
      },
    },
    cardHeight: {
      type: String,
      required: false,
      default() {
        return "80"
      },
    },
  },
  data() {
    return { selected: false }
  },
  computed: {
    imageUrl() {
      return this.obj[this.imageFieldName]
    },
    label() {
      return this.obj[this.labelFieldName]
    },
    orderId() {
      return this.obj.orderId || 0
    },
    heightStyle() {
      return `height: ${this.cardHeight}`
    },
  },
}
</script>

<style lang="scss" scoped>
img {
  border-radius: 100%;
}
.draggable-card {
  cursor: move;
}
</style>
