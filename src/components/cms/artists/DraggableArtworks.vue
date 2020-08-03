<template>
  <b-form-group horizontal :label="title">
    <draggable
      :list="editedObjectArray"
      :disabled="!enabled"
      class="list-group"
      ghost-class="ghost"
      @start="dragging = true"
      @end="dragging = false"
    >
      <DraggableArtworkCard
        v-for="(object, idx) in editedObjectArray"
        :key="object.orderId"
        :artwork="object"
        :idx="idx"
        :draggable="true"
        class="list-group-item"
        @removeAt="removeAt(object)"
      />
    </draggable>
  </b-form-group>
</template>

<script>
import DraggableArtworkCard from "./DraggableArtworkCard.vue"

export default {
  name: "DraggableList",
  components: { DraggableArtworkCard },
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
      enabled: true,
      editedObjectArray: [],
      dragging: false,
      showAddMoreModal: false,
    }
  },
  watch: {
    editedObjectArray(newArtworks) {
      this.updateOrder()
      this.$emit("input", this.editedObjectArray)
    },
  },

  created() {
    this.editedObjectArray = this.value.map((o) => ({ ...o }))
    if (this.editedObjectArray && this.editedObjectArray[0]) {
      if (!this.editedObjectArray[0].orderId) {
        this.updateOrder()
      }
      this.editedObjectArray.sort((a, b) => a.orderId - b.orderId)
    }
  },
  methods: {
    updateOrder() {
      this.editedObjectArray.forEach((a, idx) => {
        a.orderId = idx + 1
      })
      this.$store.dispatch("cms/artworks/trackArtworkOrder", this.editedObjectArray)
    },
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
