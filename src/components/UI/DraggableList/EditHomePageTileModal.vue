<template>
  <div class="d-flex align-items-center p-3">
    <b-modal
      id="edit-tile"
      button-size="sm"
      size="md"
      ok-title="Apply"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Edit Home Page Tile"
      @ok="saveChanges"
      @hide="onModalHide"
    >
      <div>
        <InputControl v-model="editedTile.title" title="Title" />
        <InputControl v-model="editedTile.url" title="Target URL" />
        <ImageCropper
          title="Tile Image"
          :original-server-image-url="tile.imageUrl"
          :aspect-ratio="aspectRatio"
          :target-folder="targetFolder"
          cover-image-action="resources/updateHomePageTileImage"
        />
      </div>
    </b-modal>
  </div>
</template>

<script>
import ImageCropper from "@/components/UI/ImageCropper.vue"
import InputControl from "@/components/UI/InputControl.vue"

export default {
  name: "EditHomePageTileModal",
  components: { ImageCropper, InputControl },
  props: {
    tile: { type: Object, required: true },
  },
  data() {
    return {
      editedTile: { ...this.tile },
      aspectRatio: 1,
      targetFolder: "resources/homePage/tiles",
    }
  },
  computed: {},
  watch: {
    tile() {
      this.editedTile = { ...this.tile }
    },
  },
  methods: {
    showModal() {
      this.$bvModal.show("edit-tile")
    },
    closeModal() {
      this.$emit("closeModal")
    },
    onModalHide(e) {
      if (e.trigger === "cancel") {
        this.$emit("closeModal")
        this.$bvModal.hide("edit-tile")
      }
    },
    saveChanges() {
      if (this.tile.title !== this.editedTile.title || this.tile.url !== this.editedTile.url) {
        this.$emit("saveChanges", this.editedTile)
      }
    },
  },
}
</script>
