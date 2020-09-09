<template>
  <div class="draggable-list col-12">
    <AddOptionModal
      v-if="showAddMoreModal"
      :show-modal="showAddMoreModal"
      :title="'Add a new category'"
      @closeModal="closeAddModal"
      @saveChanges="saveChanges"
    />
    <b-modal
      id="modal-edit-text"
      header-bg-variant="secondary"
      header-text-variant="light"
      button-size="sm"
      ok-title="Next"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Edit text"
      @ok="closeEditModal"
    >
      <form ref="form" @submit.stop.prevent="handleNext">
        <b-form-input v-model="editModalNewText" @keydown.enter.prevent="() => {}" />
      </form>
    </b-modal>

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
          :text="object.text"
          :idx="idx"
          :draggable="true"
          class="list-group-item"
          @removeAt="removeAt(object)"
          @edit="edit(object.text)"
        />
      </draggable>
    </div>
    <div v-show="!showAddMoreModal" class="d-flex justify-content-center col-6">
      <button type="button" class="btn btn-primary" @click="toggleModal">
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
    pageName: { type: String, required: true },
    listName: { type: String, required: true },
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
      editModalOldText: "",
      editModalNewText: "",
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

  mounted() {
    this.editedObjectArray = this.value.map((o) => ({ ...o }))
    this.editedObjectArray.sort((a, b) => a.orderId - b.orderId)
  },

  methods: {
    toggleModal() {
      this.showAddMoreModal = !this.showAddMoreModal
    },

    removeAt(objectToRemove) {
      this.editedObjectArray = this.editedObjectArray.filter((a) => {
        return a.text !== objectToRemove.text
      })
    },

    edit(text) {
      this.editModalOldText = text
      this.editModalNewText = text
      this.$bvModal.show("modal-edit-text")
    },

    closeAddModal() {
      this.toggleModal()
    },

    closeEditModal() {
      this.$emit("editText", {
        pageName: this.pageName,
        listName: this.listName,
        oldText: this.editModalOldText,
        newText: this.editModalNewText,
      })
    },

    saveChanges(newOptionText) {
      const newOption = { orderId: this.editedObjectArray.length, text: newOptionText }
      this.editedObjectArray.push(newOption)
      this.closeAddModal()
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
