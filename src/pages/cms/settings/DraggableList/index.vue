<template>
  <div class="draggable-list col-6">
    <AddOptionModal
      v-if="showAddMoreModal"
      :show-modal="showAddMoreModal"
      :title="'Add a new category'"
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
        <OptionCard
          v-for="(object, idx) in editedObjectArray"
          :key="object.orderId"
          :label="object.label"
          :idx="idx"
          :draggable="true"
          class="list-group-item"
          @removeAt="removeAt(object)"
        />
      </draggable>
    </div>
    <div v-show="!showAddMoreModal" class="d-flex justify-content-center col-6">
      <button type="button" class="btn btn-primary" @click="toggleShowArtworks">
        Create New Option
      </button>
    </div>
  </div>
</template>

<script>
import OptionCard from "./OptionCard.vue"
import AddOptionModal from "./AddOptionModal.vue"

export default {
  name: "DraggableList",
  components: { OptionCard, AddOptionModal },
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
    toggleShowArtworks() {
      this.showAddMoreModal = !this.showAddMoreModal
    },

    removeAt(objectToRemove) {
      console.log(objectToRemove)
      this.editedObjectArray = this.editedObjectArray.filter((a) => {
        return a.label !== objectToRemove.label
      })
    },

    closeModal() {
      this.toggleShowArtworks()
    },

    saveChanges(newOptionText) {
      const newOption = { orderId: this.editedObjectArray.length, label: newOptionText }
      this.editedObjectArray.push(newOption)
      this.closeModal()
    },
  },
}
</script>

<style scoped>
.buttons {
  margin-top: 35px;
}

.draggable-list {
  padding-top: 30px;
  padding-bottom: 30px;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
