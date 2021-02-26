<template>
  <div class="d-flex align-items-center pb-5">
    <b-btn class="btn rounded-0" variant="primary" :disabled="!enabled" @click="initThenShowModal">
      <span>Add Artwork </span>
    </b-btn>
    <b-modal
      id="add-artwork"
      button-size="sm"
      size="xl"
      :ok-title="loadingFile ? 'Uploading Files...' : 'Save Changes'"
      hide-backdrop
      class="modal-lg"
      content-class="shadow"
      title="Add an Artwork"
      :ok-disabled="loadingFile"
      :cancel-disabled="loadingFile"
      @ok="saveChanges"
    >
      <div class="container">
        <b-form-group horizontal label="Title">
          <b-form-input
            v-model="editedArtwork.title"
            placeholder="Title"
            class="m-2 p-2 form-control"
            label="filter by artist or artwork"
            type="text"
            @keydown.enter.prevent="() => {}"
          />
        </b-form-group>

        <b-form-group horizontal label="Description">
          <b-form-textarea v-model="editedArtwork.description" rows="5" />
        </b-form-group>

        <SizeForm v-model="editedArtwork.size" />

        <b-row>
          <YearPicker v-model="editedArtwork.publishYear" :title="'Year Published'" class="col-md-4" />
          <b-form-checkbox v-model="editedArtwork.isFramed" class="col-md-4"> Is the artwork framed? </b-form-checkbox>
          <b-form-checkbox v-model="editedArtwork.isEditioned" class="col-md-4">
            Is this an editioned work?
          </b-form-checkbox>
        </b-row>

        <b-row>
          <InputControl v-model="editedArtwork.materials" :title="'Materials'" class="col-md-6" />
          <DropDown
            v-model="editedArtwork.classification"
            :options="classifications"
            title="Classification"
            class="col-md-6"
          />
        </b-row>

        <div class="col-sm-8">
          <ArtworksImageUploader
            v-model="editedArtwork.images"
            :title="'Upload Images (Up to 3 .jpg or .png files, up to 30 MB each)'"
            :target-folder="imageFolder"
            :dispatch-action="'cms/exhibitions/addSubmissionArtworkImage'"
            :max-files="3"
            @fileUploadStarted="fileUploadStarted"
            @fileUploadFinished="fileUploadFinished"
            @fileUploadError="fileUploadError"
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
import InputControl from "@/components/UI/InputControl"
import DropDown from "@/components/UI/DropDown"
import { mapGetters } from "vuex"

export default {
  name: "AddArtwork",
  components: { ArtworksImageUploader, YearPicker, SizeForm, InputControl, DropDown },
  props: {
    enabled: {
      type: Boolean,
      required: true,
      default() {
        return true
      },
    },
    exhibitionId: {
      type: String,
      required: true,
    },
    submissionId: {
      type: String,
      required: true,
    },
    artwork: {
      type: Object,
      required: false,
      default() {
        return undefined
      },
    },
  },
  data() {
    return {
      editedArtwork: {
        title: "",
        description: "",
        images: [],
        publishYear: null,
        materials: "",
        size: { height: null, width: null, depth: null },
        isFramed: false,
        classification: "",
        isEditioned: false,
      },
      loadingFiles: 0,
    }
  },
  computed: {
    ...mapGetters({ classifications: "resources/classification" }),
    imageFolder() {
      return `exhibitions/${this.exhibitionId}/submissions/${this.submissionId}`
    },
    loadingFile() {
      return this.loadingFiles > 0
    },
  },
  watch: {
    artwork() {
      if (this.artwork !== undefined) this.editedArtwork = { ...this.artwork }
      else this.initData()
    },
  },
  mounted() {
    if (this.artworks !== undefined) {
      this.showModal()
    }
  },
  methods: {
    initData() {
      this.editedArtwork = {
        title: "",
        description: "",
        images: [],
        publishYear: null,
        materials: "",
        size: { height: null, width: null, depth: null },
        isFramed: false,
        classification: "",
        isEditioned: false,
      }
    },
    initThenShowModal() {
      this.$emit("AddArtworkPressed")
    },
    showModal() {
      this.$bvModal.show("add-artwork")
    },
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      if (this.artwork === undefined) this.$emit("addArtwork", { ...this.editedArtwork })
      else this.$emit("saveArtwork", { ...this.editedArtwork })
      this.initData()
    },
    fileUploadStarted() {
      this.loadingFiles += 1
      // console.log("fileUploadStarted")
    },
    fileUploadFinished() {
      this.loadingFiles -= 1
      // console.log("fileUploadFinished")
    },
    fileUploadError({ file, error }) {
      this.$snotify.error(error)
      this.loadingFiles -= 1
      // console.log("fileUploadError")
    },
  },
}
</script>
