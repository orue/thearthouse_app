<template>
  <div>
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
      @ok="saveChanges"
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
</template>

<script>
import ImageCard from "./ImageCard.vue"

export default {
  name: "AddObjects",
  components: { ImageCard },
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
      requierd: false,
      default() {
        return "cms/exhibitions/getArtworkData"
      },
    },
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
      this.$emit("saveChanges", this.selectedObjects)
    },
  },
}
</script>
