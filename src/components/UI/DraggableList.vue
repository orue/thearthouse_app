<template>
  <div class="col-6">
    <AddArtworks
      v-if="showAddMoreModal"
      :artworks="editedObjectArray"
      :show-modal="showAddMoreModal"
      @closeModal="closeModal"
      @saveChanges="saveChanges"
    />
    <div v-show="!showAddMoreModal">
      <h4>{{ title }}</h4>

      <draggable
        :list="editedObjectArray"
        :disabled="!enabled"
        class="list-group"
        ghost-class="ghost"
        @start="dragging = true"
        @end="dragging = false"
      >
        <ImageCard
          v-for="(artwork, idx) in editedObjectArray"
          :key="artwork.orderId"
          :artwork="artwork"
          :idx="idx"
          :draggable="true"
          class="list-group-item"
          @removeAt="removeAt(artwork)"
        />
      </draggable>
    </div>
    <div v-show="!showAddMoreModal" class="d-flex justify-content-center">
      <button
        type="button"
        class="btn btn-primary"
        :title="'Choose artworks for this exhibition'"
        @click="toggleShowArtworks"
      >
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
