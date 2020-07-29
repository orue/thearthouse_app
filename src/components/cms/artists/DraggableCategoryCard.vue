<template>
  <div class="draggable-card">
    <b-row v-show="draggable" align-v="center">
      <b-col class="col-1">
        <i class="fa fa-align-justify handle" />
      </b-col>
      <b-col class="col-8">
        {{ name }}
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "DraggableCategoryCard",
  props: {
    category: { type: Object, required: true },
    idx: { type: Number, required: true },
    draggable: { type: Boolean, required: true },
  },
  data() {
    return { selected: false }
  },
  computed: {
    name() {
      return this.category.category
    },
    order() {
      return this.category.order
    },
  },
}
</script>

<style lang="scss" scoped>
.draggable-card {
  cursor: move;
}
</style>
