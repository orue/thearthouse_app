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
          :key="object[orderFieldName]"
          :object="object"
          :idx="idx"
          class="list-group-item"
          :order-field-name="orderFieldName"
          :image-field-name="imageFieldName"
          :label-field-name="labelFieldName"
          :allow-edit-label="allowEditLabel"
          :show-edit-modal-button="showEditModalButton"
          :show-remove-button="showRemoveButton"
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
    orderFieldName: {
      type: String,
      required: false,
      default() {
        return "orderId"
      },
    },
    title: { type: String, required: false, default: "" },
    showAddMoreButton: { type: Boolean, required: false, default: true },
    allowEditLabel: { type: Boolean, required: false, default: false },
    showEditModalButton: { type: Boolean, required: false, default: false },
    showRemoveButton: { type: Boolean, required: false, default: true },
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
        a[this.orderFieldName] = idx + 1
      })
      this.$emit("input", this.editedObjectArray)
    },
  },

  mounted() {
    if (this.value == undefined) return
    this.editedObjectArray = this.value.map((o) => ({ ...o }))
    this.editedObjectArray.sort((a, b) => a[this.orderFieldName] - b[this.orderFieldName])
  },

  methods: {
    ShowEditModal(object) {
      this.selectedCard = { ...object, key: object[this.orderFieldName] }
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
      this.earlierObjects = this.editedObjectArray.filter((o) => o[this.orderFieldName] < object[this.orderFieldName])
      this.laterObjects = this.editedObjectArray.filter((o) => o[this.orderFieldName] >= object[this.orderFieldName] && o.url !== object.url)
      this.laterObjects.forEach((o) => {
        o[this.orderFieldName] = o[this.orderFieldName] + 1
      })
      this.editedObjectArray = [].concat(this.earlierObjects, object, this.laterObjects)
      this.editedObjectArray.sort((a, b) => a[this.orderFieldName] - b[this.orderFieldName])
    },
    UpdateSelectedCard(card) {
      let cardRef = this.editedObjectArray.find((o) => o[this.orderFieldName] === card[this.orderFieldName])
      cardRef.url = card.url
      cardRef.title = card.title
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
