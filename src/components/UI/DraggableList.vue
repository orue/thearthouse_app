<template>
  <div>
    <div class="row">
      <div class="col-2">
        <div class="form-group">
          <div class="btn-group-vertical buttons" role="group" aria-label="Basic example">
            <button v-show="!showAddArtworks" class="btn btn-secondary" @click="toggleShowArtworks">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
    <AddArtworks
      v-show="showAddArtworks"
      :artworks="editedArtworks"
      :show-modal="showAddArtworks"
      @closeModal="closeModal"
    />
    <div v-show="!showAddArtworks" class="col-6">
      <h3>Artwork order:</h3>

      <draggable
        :list="editedArtworks"
        :disabled="!enabled"
        class="list-group"
        ghost-class="ghost"
        @start="dragging = true"
        @end="dragging = false"
      >
        <ImageCard
          v-for="(artwork, idx) in editedArtworks"
          :key="artwork.orderId"
          :artwork="artwork"
          :idx="idx"
          :draggable="true"
          class="list-group-item"
          @removeAt="removeAt(artwork)"
        />
      </draggable>
    </div>
  </div>
</template>

<script>
import ImageCard from "./ImageCard.vue"
import AddArtworks from "../cms/exhibitions/AddArtworks.vue"

export default {
  name: "DraggableList",
  components: { ImageCard, AddArtworks },
  props: {
    artworks: { type: Array, required: true },
  },
  order: 0,

  data() {
    return {
      enabled: true,
      editedArtworks: [],
      dragging: false,
      showAddArtworks: false,
    }
  },
  watch: {
    editedArtworks(newArtworks) {
      this.editedArtworks.forEach((a, idx) => {
        a.orderId = idx + 1
      })
    },
  },

  created() {
    this.editedArtworks = this.artworks.map((o) => ({ ...o }))
  },

  methods: {
    add: function () {
      this.showAddArtworks = true
      // this.editedArtworks.push({
      //   orderId: this.editedArtworks.length,
      //   title: "Untitled",
      //   coverImageUrl:
      //     "https://storage.googleapis.com/thearthouse-webapp.appspot.com/artists/stasi-bobo-ligon/artworks/untitled/Untitled_120x120.jpg",
      //   url: "artists/stasi-bobo-ligon/untitled",
      // })
    },
    toggleShowArtworks() {
      this.showAddArtworks = !this.showAddArtworks
    },
    removeAt(artwork) {
      console.log(artwork)
      this.editedArtworks = this.editedArtworks.filter((a) => {
        return a.url !== artwork.url
      })
    },
    closeModal() {
      this.toggleShowArtworks()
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
