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
      <div class="container">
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

        <SizeForm v-model="size" />

        <b-row>
          <YearPicker v-model="publishYear" :title="'Year Published'" class="col-md-4" />
          <b-form-checkbox v-model="isFramed" class="col-md-4"> Is the artwork framed? </b-form-checkbox>
          <b-form-checkbox v-model="isEditioned" class="col-md-4"> Is this an editioned work? </b-form-checkbox>
        </b-row>

        <b-row>
          <InputControl v-model="materials" :title="'Materials'" class="col-md-6" />
          <DropDown v-model="classification" :options="classifications" title="Classification" class="col-md-6" />
        </b-row>

        <div class="col-sm-8">
          <ArtworksImageUploader
            v-model="images"
            :title="'Upload Images (Up to 3 .jpg or .png files, up to 30 MB each)'"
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
  computed: {
    ...mapGetters({ classifications: "resources/classification" }),
    imageFolder() {
      return `exhibitions/${this.exhibitionId}/submissions/${this.submissionId}`
    },
  },
  mounted() {
    if (this.artworks !== undefined) {
      this.showModal()
    }
  },
  watch: {
    artwork() {
      this.title = this.artwork.title
    },
  },
  methods: {
    showModal() {
      // this.title = ""
      // this.description = ""
      // this.images = []
      this.$bvModal.show("add-artwork")
    },
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      if (this.artwork === undefined)
        this.$emit("addArtwork", { title: this.title, description: this.description, images: this.images })
      else
        this.$emit("saveArtwork", {
          id: this.artwork.id,
          title: this.title,
          description: this.description,
          images: this.images,
        })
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
