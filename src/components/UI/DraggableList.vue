<template>
  <div>
    <div class="row">
      <div class="col-2">
        <div class="form-group">
          <div class="btn-group-vertical buttons" role="group" aria-label="Basic example">
            <button v-show="!showAddArtworks" class="btn btn-secondary" @click="toggleShowArtworks">
              Add
            </button>
          </div>

          <!-- <div class="form-check">
            <input id="disabled" v-model="enabled" type="checkbox" class="form-check-input" />
            <label class="form-check-label" for="disabled">DnD enabled</label>
          </div> -->
        </div>
      </div>
    </div>
    <AddArtworks
      v-show="showAddArtworks"
      :artworks="editedArtworks"
      :show-modal="showAddArtworks"
      @closeModal="closeModal"
    />
    <div v-show="!showAddArtworks" class="col-6">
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
        <DraggableCard
          v-for="artwork in editedArtworks"
          :key="artwork.orderId"
          :artwork="artwork"
          class="list-group-item"
          @removeAt="removeAt(artwork)"
        />
      </draggable>
    </div>
  </div>
</template>

<script>
import DraggableCard from "./DraggableCard.vue"
import AddArtworks from "../cms/exhibitions/AddArtworks.vue"

export default {
  name: "DraggableList",
  components: { DraggableCard, AddArtworks },
  props: {
    artworks: { type: Array, required: true },
  },
  order: 0,

  data() {
    return {
      enabled: true,
      editedArtworks: [],
      dragging: false,
      showAddArtworks: false,
    }
  },
  created() {
    this.editedArtworks = this.artworks.map((o) => ({ ...o }))
  },
  methods: {
    add: function () {
      this.showAddArtworks = true
      // this.editedArtworks.push({
      //   orderId: this.editedArtworks.length,
      //   title: "Untitled",
      //   coverImageUrl:
      //     "https://storage.googleapis.com/thearthouse-webapp.appspot.com/artists/stasi-bobo-ligon/artworks/untitled/Untitled_120x120.jpg",
      //   url: "artists/stasi-bobo-ligon/untitled",
      // })
    },
    toggleShowArtworks() {
      this.showAddArtworks = !this.showAddArtworks
    },
    checkMove: function (e) {
      e.element.OrderId = e.draggedContext.futureIndex + 1
      window.console.log("Future index: " + e.draggedContext.futureIndex)
    },
    removeAt(artwork) {
      console.log(artwork)
      this.editedArtworks = this.editedArtworks.filter((a) => {
        return a.url !== artwork.url
      })
    },
    closeModal() {
      this.toggleShowArtworks()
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
