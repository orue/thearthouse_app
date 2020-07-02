<template>
  <div class="col-6">
    <AddArtworks
      v-if="showAddArtworks"
      :artworks="editedArtworks"
      :show-modal="showAddArtworks"
      @closeModal="closeModal"
      @saveChanges="saveChanges"
    />
    <div v-show="!showAddArtworks">
      <h4>{{ title }}</h4>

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
    <div v-show="!showAddArtworks" class="d-flex justify-content-center">
      <button type="button" class="btn btn-primary" @click="toggleShowArtworks">
        Add Artworks
      </button>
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
    this.editedArtworks.sort((a, b) => a.orderId - b.orderId)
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
