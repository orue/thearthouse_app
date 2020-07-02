<template>
  <div v-if="showModal">
    <transition name="modal">
      <div class="modal-mask">
        <div class="modal-wrapper">
          <div class="modal-dialog" role="document">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">
                  Choose artworks for this exhibition
                </h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                  <span aria-hidden="true" @click="closeModal">&times;</span>
                </button>
              </div>
              <div class="modal-body">
                <input v-model="searchText" label="filter by artist or artwork" type="text" />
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
                    Close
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
import ImageCard from "../../UI/ImageCard.vue"

export default {
  name: "AddArtworks",
  components: { ImageCard },
  props: {
    showModal: { type: Boolean, required: true },
    artworks: { type: Array, required: true },
  },
  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks")
    await store.dispatch("cms/artists/fetchArtists")
  },
  data() {
    return {
      editedArtworks: this.artworks.map((o) => ({ ...o })),
      searchText: "",
    }
  },
  computed: {
    allArtworks() {
      return this.$store.getters["cms/artworks/getAllArtworks"]
    },
    unchosenArtworks() {
      const chosenUrls = this.editedArtworks.map((a) => a.coverImageUrl)
      return this.allArtworks.filter(function (a) {
        return !chosenUrls.includes(a.coverImageUrl)
      })
    },
    selectedArtworks() {
      const ImageCards = this.$refs.ImageCard
      const selectedImages = ImageCards.filter((ic) => {
        return ic.selected
      }).map((ic) => ic.artwork)
      return selectedImages
    },
    searchResults() {
      if (this.searchText.length <= 2) {
        return this.unchosenArtworks
      } else {
        return this.unchosenArtworks.filter((a) => {
          return (
            a.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
            a.artist.name.toLowerCase().includes(this.searchText.toLowerCase())
          )
        })
      }
    },
  },
  methods: {
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      this.$emit("saveChanges", this.selectedArtworks)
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
