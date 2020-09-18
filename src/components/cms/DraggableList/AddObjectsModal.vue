<template>
  <div v-if="showModal">
    <transition name="modal">
      <div class="modal-mask">
        <div class="modal-wrapper">
          <div class="modal-dialog" role="document">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">
                  {{ title }}
                </h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                  <span aria-hidden="true" @click="closeModal">&times;</span>
                </button>
              </div>
              <div class="modal-body">
                <input
                  v-model="searchText"
                  label="filter by artist or artwork"
                  type="text"
                  @keydown.enter.prevent="() => {}"
                />
              </div>
              <div class="">
                <ImageCard
                  v-for="(artwork, idx) in searchResults"
                  ref="ImageCard"
                  :key="idx"
                  :artwork="artwork"
                  :idx="idx"
                  :draggable="false"
                />
                <div class="modal-footer">
                  <button type="button" class="btn btn-secondary" @click="closeModal">
                    Cancel
                  </button>
                  <button type="button" class="btn btn-primary" @click="saveChanges">
                    Save changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import ImageCard from "./ImageCard.vue"

export default {
  name: "AddObjects",
  components: { ImageCard },
  props: {
    showModal: { type: Boolean, required: true },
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

<style lang="scss" scoped>
.modal-mask {
  position: fixed;
  z-index: 9998;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: table;
  transition: opacity 0.3s ease;
}

.modal-wrapper {
  display: table-cell;
  vertical-align: middle;
}
</style>
