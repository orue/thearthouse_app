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
                <input v-model="searchText" type="text" />
              </div>
              <div class="">
                <img v-for="(artwork, idx) in searchResults" key="artwork.coverImageUrl" :src="artwork.coverImageUrl" />
                <div class="modal-footer">
                  <button type="button" class="btn btn-secondary" @click="closeModal">
                    Close
                  </button>
                  <button type="button" class="btn btn-primary">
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
export default {
  name: "AddArtworks",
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
    searchResults() {
      if (this.searchText.length <= 2) {
        return this.allArtworks
      } else {
        return this.allArtworks.filter((a) => {
          return a.title.toLowerCase().includes(this.searchText.toLowerCase())
        })
      }
    },
  },
  methods: {
    closeModal() {
      this.$emit("closeModal")
    },
  },
}
</script>

<style lang="scss" scoped></style>
