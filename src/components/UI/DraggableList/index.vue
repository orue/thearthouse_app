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
          :key="object.orderId"
          :object="object"
          :idx="idx"
          class="list-group-item"
          :image-field-name="imageFieldName"
          :label-field-name="labelFieldName"
          :allow-edit-label="allowEditLabel"
          :show-edit-modal-button="showEditModalButton"
          @removeAt="RemoveObject(object)"
          @updateOrder="UpdateOrder(object)"
          @showEditModal="ShowEditModal(object)"
        />
      </draggable>
    </div>
    <div class="d-flex align-items-center">
      <AddArtworksModal
        :selected-objects="editedObjectArray"
        :all-objects="allArtworks"
        :show-add-more-button="showAddMoreButton"
        @saveChanges="AddObjects"
      />
    </div>
    <EditHomePageTileModal :tile="selectedCard" @saveChanges="UpdateSelectedCard" />
  </div>
</template>

<script>
import { mapGetters } from "vuex"
import DraggableCard from "./DraggableCard.vue"
import AddArtworksModal from "./AddArtworksModal.vue"
import EditHomePageTileModal from "./EditHomePageTileModal.vue"

export default {
  name: "DraggableList",
  components: { DraggableCard, AddArtworksModal, EditHomePageTileModal },
  props: {
    value: { type: Array, required: true },
    allArtworks: {
      type: Array,
      required: false,
      default() {
        return []
      },
    },
    imageFieldName: { type: String, required: true },
    labelFieldName: { type: String, required: true },
    title: { type: String, required: false, default: "" },
    showAddMoreButton: { type: Boolean, required: false, default: true },
    allowEditLabel: { type: Boolean, required: false, default: false },
    showEditModalButton: { type: Boolean, required: false, default: false },
  },

  data() {
    return {
      enabled: true,
      editedObjectArray: [],
      dragging: false,
      selectedCard: {},
    }
  },

  watch: {
    editedObjectArray() {
      this.editedObjectArray.forEach((a, idx) => {
        a.orderId = idx + 1
      })
      this.$emit("input", this.editedObjectArray)
    },
  },

  mounted() {
    this.editedObjectArray = this.value.map((o) => ({ ...o }))
    this.editedObjectArray.sort((a, b) => a.orderId - b.orderId)
  },

  methods: {
    ShowEditModal(object) {
      this.selectedCard = { ...object, key: object.orderId }
      this.$store.dispatch("resources/selectHomePageTile", this.selectedCard)
      this.$bvModal.show("edit-tile")
    },
    AddObjects(artworks) {
      this.editedObjectArray = this.editedObjectArray.concat(artworks)
    },

    RemoveObject(objectToRemove) {
      // todo: use this vue-specific way of deleting an item from an array
      // this.$delete(this.editedObjectArray, objectToRemove)
      this.$emit("RemoveObject", objectToRemove)
      this.editedObjectArray = this.editedObjectArray.filter((a) => {
        return a[this.imageFieldName] !== objectToRemove[this.imageFieldName]
      })
    },
    UpdateOrder(object) {
      this.earlierObjects = this.editedObjectArray.filter((o) => o.orderId < object.orderId)
      this.laterObjects = this.editedObjectArray.filter((o) => o.orderId >= object.orderId && o.url !== object.url)
      this.laterObjects.forEach((o) => {
        o.orderId = o.orderId + 1
      })
      this.editedObjectArray = [].concat(this.earlierObjects, object, this.laterObjects)
      this.editedObjectArray.sort((a, b) => a.orderId - b.orderId)
    },
    UpdateSelectedCard(card) {
      this.selectedCard = card
      this.editedObjectArray = this.editedObjectArray.filter((o) => o.id !== card.id)
      this.editedObjectArray.push(card)
      this.$store.dispatch("resources/updateHomePageTile", card)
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
