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
        </div>
      </div>
    </div>
    <AddArtworks
      v-if="showAddArtworks"
      :artworks="editedArtworks"
      :show-modal="showAddArtworks"
      @closeModal="closeModal"
      @saveChanges="saveChanges"
    />
    <div v-show="!showAddArtworks" class="col-6">
      <h3>Artwork order:</h3>

      <draggable
        :list="editedArtworks"
        :disabled="!enabled"
        class="list-group"
        ghost-class="ghost"
        @start="dragging = true"
        @end="dragging = false"
      >
        <ImageCard
          v-for="(artwork, idx) in editedArtworks"
          :key="artwork.orderId"
          :artwork="artwork"
          :idx="idx"
          :draggable="true"
          class="list-group-item"
          @removeAt="removeAt(artwork)"
        />
      </draggable>
    </div>
  </div>
</template>

<script>
import ImageCard from "./ImageCard.vue"
import AddArtworks from "../cms/exhibitions/AddArtworks.vue"

export default {
  name: "DraggableList",
  components: { ImageCard, AddArtworks },
  props: {
    value: { type: Array, required: true },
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
  watch: {
    editedArtworks(newArtworks) {
      this.editedArtworks.forEach((a, idx) => {
        a.orderId = idx + 1
      })
      this.$emit("input", this.editedArtworks)
    },
  },

  created() {
    this.editedArtworks = this.value.map((o) => ({ ...o }))
  },

  methods: {
    add: function () {
      this.showAddArtworks = true
    },
    toggleShowArtworks() {
      this.showAddArtworks = !this.showAddArtworks
    },
    removeAt(artwork) {
      console.log(artwork)
      this.editedArtworks = this.editedArtworks.filter((a) => {
        return a.coverImageUrl !== artwork.coverImageUrl
      })
    },
    closeModal() {
      this.toggleShowArtworks()
    },
    saveChanges(selectedArtworks) {
      this.editedArtworks = this.editedArtworks.concat(selectedArtworks)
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
