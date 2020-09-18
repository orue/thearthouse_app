<template>
  <div class="col-6">
    <AddObjectsModal
      v-if="showAddMoreModal"
      :object-array="editedObjectArray"
      :show-modal="showAddMoreModal"
      :title="'Choose artworks for this exhibition'"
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
          v-for="(object, idx) in editedObjectArray"
          :key="object.orderId"
          :artwork="object"
          :idx="idx"
          :draggable="true"
          class="list-group-item"
          @removeAt="removeAt(object)"
        />
      </draggable>
    </div>
    <!-- <div v-show="!showAddMoreModal" class="d-flex justify-content-center">
      <button type="button" class="btn btn-primary" @click="toggleShowArtworks">
        Add Artworks
      </button>
    </div> -->
    <div class="d-flex align-items-center">
      <a class="modal-link" href="#" @click="$bvModal.show('add-artwork')">Add Artworks</a>
      <b-modal
        id="add-artwork"
        button-size="sm"
        size="lg"
        ok-title="Save Changes"
        hide-header-close
        hide-backdrop
        class="modal-xl"
        content-class="shadow"
        title="Exhibition Artwork Sellection"
      >
        <div class="modal-body">
          <input v-model="searchText" label="filter by artist or artwork" type="text" @keydown.enter.prevent="() => {}" />
        </div>
        <ImageCard
          v-for="(artwork, idx) in searchResults"
          ref="ImageCard"
          :key="idx"
          :artwork="artwork"
          :idx="idx"
          :draggable="false"
        />
      </b-modal>
    </div>
  </div>
</template>

<script>
import ImageCard from "./ImageCard.vue"
import AddObjectsModal from "./AddObjectsModal.vue"

export default {
  name: "DraggableList",
  components: { ImageCard, AddObjectsModal },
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
      searchText: "",
      attributesToWatch: ["title", "artistName"],
    }
  },
  computed: {
    allObjects() {
      return this.$store.getters["cms/exhibitions/getArtworkData"]
    },
    unchosenObjects() {
      const url = this.editedObjectArray.map((a) => a.url)
      return this.allObjects.filter(function (a) {
        return !url.includes(a.url)
      })
    },
    selectedObjects() {
      const ImageCards = this.$refs.ImageCard
      const selectedImages = ImageCards.filter((ic) => {
        return ic.selected
      }).map((ic) => ic.artwork)
      return selectedImages
    },
    searchResults() {
      if (this.searchText.length <= 2) {
        return this.unchosenObjects
      } else {
        return this.unchosenObjects.filter((a) => {
          return this.attributesToWatch.some((watcher) => {
            return a[watcher].toLowerCase().includes(this.searchText.toLowerCase())
          })
        })
      }
    },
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
      // todo: use this vue-specific way of deleting an item from an array
      // this.$delete(this.editedObjectArray, objectToRemove)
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
