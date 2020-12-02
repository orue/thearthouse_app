<template>
  <div class="d-flex align-items-center p-3">
    <b-btn class="btn rounded-0" variant="primary" :disabled="!enabled" @click="showModal">
      <span>Add Artwork&nbsp;&nbsp;&nbsp;</span><i class="far fa-plus-square" />
    </b-btn>
    <b-modal
      id="add-artwork"
      button-size="sm"
      size="xl"
      ok-title="Save Changes"
      hide-backdrop
      class="modal-lg"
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
        <YearPicker v-model="publishYear" :title="'Year Published'" />
        <SizeForm v-model="size" />

        <b-form-group horizontal label="Description">
          <b-form-textarea v-model="description" rows="5" />
        </b-form-group>

        <div class="col-sm-8">
          <ArtworksImageUploader
            v-model="images"
            :title="'Upload Images (Up to 3 .jpg, .jpeg, or .png files, up to 30 MB)'"
            :target-folder="imageFolder"
            :dispatch-action="'cms/exhibitions/addSubmissionImage'"
            :max-files="3"
            @fileUploadStarted="fileUploadStarted"
            @fileUploadFinished="fileUploadFinished"
            @fileUploadError="showUploadErrorMessage"
          />
        </div>
      </div>
    </b-modal>
  </div>
</template>

<script>
import ArtworksImageUploader from "@/components/frontEnd/submissions/ArtworksImageUploader.vue"
import SizeForm from "@/components/cms/artworks/SizeForm.vue"
import YearPicker from "@/components/UI/YearPicker"

export default {
  name: "AddArtwork",
  components: { ArtworksImageUploader, YearPicker, SizeForm },
  props: {
    enabled: {
      type: Boolean,
      required: true,
      default() {
        return true
      },
    },
  },
  data() {
    return {
      title: "",
      description: "",
      images: [],
      imageFolder: "submissions",
      publishYear: null,
      size: { height: null, width: null, depth: null },
    }
  },
  methods: {
    showModal() {
      this.title = ""
      this.description = ""
      this.images = []
      this.$bvModal.show("add-artwork")
    },
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      this.$emit("saveChanges", { title: this.title, description: this.description, images: this.images })
    },
    fileUploadStarted() {
      console.log("fileUploadStarted")
    },
    fileUploadFinished() {
      console.log("fileUploadFinished")
    },
    showUploadErrorMessage() {
      console.log("showUploadErrorMessage")
    },
  },
}
</script>
