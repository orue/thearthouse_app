<template>
  <div class="d-flex align-items-center p-3">
    <b-button @click="showModal"> edit </b-button>

    <b-modal
      id="edit-tile"
      button-size="sm"
      size="lg"
      ok-title="Save Changes"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Artwork Selection"
      @ok="saveChanges"
      @hide="onModalHide"
    >
      <div>
        <InputControl v-model="editedTile.title" title="Title" />
        <InputControl v-model="editedTile.url" title="Target URL" />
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
    }
  },
  computed: {},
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
