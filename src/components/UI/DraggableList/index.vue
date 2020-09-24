<template>
  <div class="col-12">
    <div>
      <h4>{{ title }}</h4>

      <draggable
        :list="editedObjectArray"
        :disabled="!enabled"
        class="list-group"
        ghost-class="ghost"
        @start="dragging = true"
        @end="dragging = false"
      >
        <DraggableCard
          v-for="(object, idx) in editedObjectArray"
          :key="idx"
          :artwork="object"
          :idx="idx"
          :draggable="true"
          class="list-group-item"
          :image-field-name="imageFieldName"
          :label-field-name="labelFieldName"
          @removeAt="RemoveArtwork(object)"
        />
      </draggable>
    </div>
    <div class="d-flex align-items-center">
      <AddObjectsModal
        :object-array="editedObjectArray"
        :show-add-more-button="showAddMoreButton"
        @saveChanges="AddArtworks"
      />
    </div>
  </div>
</template>

<script>
import DraggableCard from "./DraggableCard.vue"
import AddObjectsModal from "./AddObjectsModal.vue"

export default {
  name: "DraggableList",
  components: { DraggableCard, AddObjectsModal },
  props: {
    value: { type: Array, required: true },
    title: {
      type: String,
      required: false,
      default() {
        return "TITLE GOES HERE"
      },
    },
    imageFieldName: { type: String, required: true },
    labelFieldName: { type: String, required: true },
    showAddMoreButton: { type: Boolean, required: false, default: true },
    allowEditLabel: { type: Boolean, required: false, default: false },
  },

  data() {
    return {
      enabled: true,
      editedObjectArray: [],
      dragging: false,
      searchText: "",
      attributesToWatch: ["title", "artistName"],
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
    AddArtworks(artworks) {
      this.editedObjectArray = this.editedObjectArray.concat(artworks)
    },

    RemoveArtwork(objectToRemove) {
      // todo: use this vue-specific way of deleting an item from an array
      // this.$delete(this.editedObjectArray, objectToRemove)
      this.editedObjectArray = this.editedObjectArray.filter((a) => {
        return a.coverImageUrl !== objectToRemove.coverImageUrl
      })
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
