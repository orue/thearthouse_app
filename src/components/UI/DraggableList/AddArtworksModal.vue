<template>
  <div class="d-flex align-items-center p-3">
    <b-btn v-show="showAddMoreButton" class="btn rounded-0" variant="primary" @click="$bvModal.show('add-artwork')">
      <span>Add Artworks&nbsp;&nbsp;&nbsp;</span><i class="far fa-plus-square" />
    </b-btn>
    <b-modal
      id="add-artwork"
      button-size="sm"
      size="lg"
      ok-title="Save Changes"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Exhibition Artwork Sellection"
      @ok="saveChanges"
    >
      <div>
        <input v-model="searchText" label="filter by artist or artwork" type="text" @keydown.enter.prevent="() => {}" />
      </div>
      <AddArtworksModalCard
        v-for="(artwork, idx) in searchResults"
        ref="ImageCard"
        :key="idx"
        :artwork="artwork"
        :idx="idx"
      />
    </b-modal>
  </div>
</template>

<script>
import AddArtworksModalCard from "./AddArtworksModalCard.vue"

export default {
  name: "AddObjects",
  components: { AddArtworksModalCard },
  props: {
    objectArray: { type: Array, required: true },
    title: {
      type: String,
      required: false,
      default() {
        return "Add More Items"
      },
    },
    attributesToWatch: {
      type: Array,
      required: false,
      default() {
        return ["title", "artistName"]
      },
    },
    allObjectsGetterPath: {
      type: String,
      required: false,
      default() {
        return "cms/exhibitions/getArtworkData"
      },
    },
    showAddMoreButton: { type: Boolean, required: true },
  },
  data() {
    return {
      editedObjectArray: this.objectArray.map((o) => ({ ...o })),
      searchText: "",
    }
  },
  computed: {
    allObjects() {
      return this.$store.getters[this.allObjectsGetterPath]
    },
    unchosenObjects() {
      const url = this.objectArray.map((a) => a.url)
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
  methods: {
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      this.$emit(
        "saveChanges",
        this.selectedObjects.map((o) => {
          return { ...o, label: `${o.title} by ${o.artistName}` }
        })
      )
    },
  },
}
</script>
