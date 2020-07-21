<template>
  <div class="col-6">
    <h4>{{ title }}</h4>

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
  </div>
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
      this.editedObjectArray.forEach((a, idx) => {
        a.orderId = idx + 1
      })
      this.$emit("input", this.editedObjectArray)
    },
  },

  created() {
    this.editedObjectArray = this.value.map((o) => ({ ...o }))
    this.editedObjectArray.sort((a, b) => a.orderId - b.orderId)
  },

  methods: {
    // mfd
    add: function () {
      this.showAddMoreModal = true
    },

    toggleShowArtworks() {
      this.showAddMoreModal = !this.showAddMoreModal
    },

    removeAt(objectToRemove) {
      console.log(objectToRemove)
      this.editedObjectArray = this.editedObjectArray.filter((a) => {
        return a.coverImageUrl !== objectToRemove.coverImageUrl
      })
    },

    closeModal() {
      this.toggleShowArtworks()
    },

    saveChanges(selectedOjbects) {
      this.editedObjectArray = this.editedObjectArray.concat(selectedOjbects)
      this.closeModal()
    },
  },
}
</script>

<style scoped>
.buttons {
  margin-top: 35px;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
