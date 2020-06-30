<template>
  <div>
    <div class="row">
      <div class="col-2">
        <div class="form-group">
          <div class="btn-group-vertical buttons" role="group" aria-label="Basic example">
            <button class="btn btn-secondary" @click="add">
              Add
            </button>
          </div>

          <div class="form-check">
            <input id="disabled" v-model="enabled" type="checkbox" class="form-check-input" />
            <label class="form-check-label" for="disabled">DnD enabled</label>
          </div>
        </div>
      </div>
    </div>
    <div class="col-6">
      <h3>Artwork order:</h3>

      <draggable
        :list="editedArtworks"
        :disabled="!enabled"
        class="list-group"
        ghost-class="ghost"
        :move="checkMove"
        @start="dragging = true"
        @end="dragging = false"
      >
        <DraggableCard v-for="artwork in editedArtworks" :key="artwork.orderId" :artwork="artwork" class="list-group-item" />
      </draggable>
    </div>
  </div>
</template>

<script>
import DraggableCard from "./DraggableCard.vue"

export default {
  name: "DraggableList",
  components: { DraggableCard },
  props: {
    artworks: { type: Array, required: true },
  },
  order: 0,

  data() {
    return {
      enabled: true,
      editedArtworks: [],
      dragging: false,
    }
  },
  created() {
    this.editedArtworks = this.artworks.map((o) => ({ ...o }))
  },
  methods: {
    add: function () {
      this.editedArtworks.push({ coverImageUrl: " ", title: "", orderId: this.editedArtworks.length + 1 })
    },

    checkMove: function (e) {
      window.console.log("Future index: " + e.draggedContext.futureIndex)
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
