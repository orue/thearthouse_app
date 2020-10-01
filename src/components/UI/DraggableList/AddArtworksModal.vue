<template>
  <div class="d-flex align-items-center p-3">
    <b-btn v-show="showAddMoreButton" class="btn rounded-0" variant="primary" @click="showModal">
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
      title="Artwork Selection"
      @ok="saveChanges"
    >
      <div>
        <input
          v-model="searchText"
          placeholder="Search"
          class="m-2 p-2 form-control"
          label="filter by artist or artwork"
          type="text"
          @keydown.enter.prevent="() => {}"
        />
      </div>
      <b-form-group class="m-2 p-1 form-group">
        <AddArtworksModalCard
          v-for="(artwork, idx) in searchResults"
          ref="ArtworkModalCard"
          :key="idx"
          :artwork="artwork"
          :idx="idx"
        />
      </b-form-group>
    </b-modal>
  </div>
</template>

<script>
import AddArtworksModalCard from "./AddArtworksModalCard.vue"

export default {
  name: "AddObjects",
  components: { AddArtworksModalCard },
  props: {
    selectedObjects: { type: Array, required: true },
    allObjects: { type: Array, required: true },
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
    showAddMoreButton: { type: Boolean, required: true },
  },
  data() {
    return {
      editedObjectArray: this.selectedObjects.map((o) => ({ ...o })),
      searchText: "",
    }
  },
  computed: {
    selectedUrls() {
      return this.selectedObjects.map((a) => a.url)
    },
    unchosenObjects() {
      const urls = this.selectedUrls
      return this.allObjects.filter(function (a) {
        return !urls.includes(a.url)
      })
    },
    newChoices() {
      const ImageCards = this.$refs.ArtworkModalCard
      const selectedImages = ImageCards.filter((ic) => {
        return ic.selected
      })
      const selectedArtworks = selectedImages.map((ic) => ic.artwork)
      return selectedArtworks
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
    showModal() {
      this.searchText = ""
      this.$bvModal.show("add-artwork")
    },
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      this.$emit(
        "saveChanges",
        this.newChoices.map((o) => {
          return { ...o, label: `${o.title} by ${o.artistName}` }
        })
      )
      const ImageCards = this.$refs.ArtworkModalCard
      ImageCards.forEach((el) => {
        el.selected = false
      })
    },
  },
}
</script>
