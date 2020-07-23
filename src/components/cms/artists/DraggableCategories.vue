<template>
  <b-form-group horizontal :label="title">
    <draggable
      :list="editedObjectArray"
      class="list-group"
      ghost-class="ghost"
      @start="dragging = true"
      @end="dragging = false"
    >
      <DraggableCategoryCard
        v-for="(object, idx) in editedObjectArray"
        :key="object.orderId"
        :category="object"
        :idx="idx"
        :draggable="true"
        class="list-group-item"
        @removeAt="removeAt(object)"
      />
    </draggable>
  </b-form-group>
</template>

<script>
import DraggableCategoryCard from "./DraggableCategoryCard"

export default {
  name: "DraggableCategories",
  components: { DraggableCategoryCard },
  props: {
    value: { type: Array, required: true },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
  order: 0,

  data() {
    return {
      editedObjectArray: [],
      dragging: false,
    }
  },
  watch: {
    editedObjectArray() {
      this.$emit("input", this.editedObjectArray)
    },
  },

  created() {
    this.editedObjectArray = this.value.map((o) => ({ ...o }))
    if (this.editedObjectArray && this.editedObjectArray[0]) {
      this.editedObjectArray.sort((a, b) => a.orderId - b.orderId)
    }
  },
}
</script>

<style lang="scss" scoped>
.buttons {
  margin-top: 35px;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
