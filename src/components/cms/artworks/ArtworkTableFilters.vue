<template>
  <div class="d-flex align-items-center p-3">
    <b-btn class="btn rounded-0" variant="primary" @click="showModal">
      <span>Add Artwork&nbsp;&nbsp;&nbsp;</span><i class="far fa-plus-square" />
    </b-btn>
    <b-modal
      id="add-artwork"
      button-size="sm"
      size="lg"
      ok-title="Save Changes"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Add an Artwork"
      @ok="saveChanges"
    >
      <div>
        <b-form-group horizontal label="Title">
          <b-form-input
            v-model="title"
            placeholder="Title"
            class="m-2 p-2 form-control"
            label="filter by artist or artwork"
            type="text"
            @keydown.enter.prevent="() => {}"
          />
        </b-form-group>

        <b-form-group horizontal label="Description">
          <b-form-textarea v-model="description" rows="5" />
        </b-form-group>
      </div>
    </b-modal>
  </div>
</template>

<script>
export default {
  name: "AddArtwork",
  components: {},
  data() {
    return {
      title: "",
      description: "",
      images: [],
    }
  },
  methods: {
    showModal() {
      this.title = ""
      this.$bvModal.show("add-artwork")
    },
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      this.$emit("saveChanges")
    },
  },
}
</script>
