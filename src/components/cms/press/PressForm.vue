<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <h3 class="card-title">
              Press Release
            </h3>
            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img :src="thumbUrl" class="press-img-profile" />
              </div>
              <div class="press-title">
                <p class="mt-3 mt-lg-0">Event Date: {{ editedPress.eventDate | formatDate }}</p>
                <div class="d-flex align-items-center">
                  <h3 class="mb-0 mr-2 text-muted mt-3 mt-lg-0">{{ editedPress.title }}</h3>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="true">
                <b-tab active>
                  <template slot="title"> <i class="ti-eye" />Overview</template>
                  <div class="form-group row">
                    <div class="col-sm-2">
                      <h6>Basics</h6>
                    </div>
                    <div class="col-sm-6">
                      <InputControl v-model="editedPress.title" :title="'Title'" />
                      <InputControl v-model="editedPress.subtitle" :title="'Subtitle'" />
                      <hr />
                      <b-form-group horizontal label="Category">
                        <DropDown v-model="editedPress.category" :options="pressCategories" />
                      </b-form-group>
                      <DatePicker v-model="editedPress.eventDate" :title="'Event Date'" />
                      <b-form-group horizontal label="Publish">
                        <b-form-checkbox id="switch" v-model="editedPress.published" variant="success" switch />
                      </b-form-group>
                    </div>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />Content</template>
                  <div class="col-md-12">
                    <b-form-group horizontal label="Content">
                      <CKEditor v-model="editedPress.body" :body="editedPress.body" :image-folder="imageFolder" />
                    </b-form-group>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-image" />Featured Images</template>
                  <div class="col-md-6">
                    <b-form-group horizontal label="Set featured image">
                      <ArtworksImageUploader
                        v-model="editedPress.featureImages"
                        :title="'Featured Image'"
                        :target-folder="imageFolder"
                        :dispatch-action="'cms/press/addImage'"
                        @fileUploadStarted="fileUploadStarted"
                        @fileUploadFinished="fileUploadFinished"
                        @fileUploadError="showUploadErrorMessage"
                      />
                      <DraggableList
                        v-model="editedPress.featureImages"
                        :image-field-name="'imageUrl'"
                        :label-field-name="'fileName'"
                        :title="'Image Order'"
                        :show-add-more-button="false"
                        :allow-edit-label="false"
                      />
                    </b-form-group>
                  </div>
                </b-tab>
                <hr />
                <b-btn variant="success" :disabled="saving" class="mr-2" type="submit">
                  <span>Save</span>
                </b-btn>
                <b-btn v-show="currentCancelButton === 'cancelEdit'" variant="light" @click="onCancelEdit">
                  Cancel
                </b-btn>
                <b-btn v-show="currentCancelButton === 'cancelNew'" variant="light" @click="onCancelNew">
                  Cancel
                </b-btn>
              </b-tabs>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import ArtworksImageUploader from "@/components/cms/artworks/ArtworksImageUploader"
import DraggableList from "@/components/UI/DraggableList"
import InputControl from "@/components/UI/InputControl"
import DropDown from "@/components/UI/DropDown"
import CKEditor from "@/components/UI/CKEditor"
import DatePicker from "@/components/UI/DatePicker"
import { mapGetters } from "vuex"
import moments from "@/mixins/moments"

export default {
  layout: "dashboard",
  name: "PressForm",

  components: {
    InputControl,
    CKEditor,
    DropDown,
    ArtworksImageUploader,
    DraggableList,
    DatePicker,
  },

  props: {
    title: {
      type: String,
      required: true,
    },
    press: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
    cancelButton: {
      type: String,
      required: false,
      default() {
        return "cancelEdit"
      },
    },
  },

  data() {
    return {
      editedPress: this.press
        ? { ...this.press, featureImages: this.press.featureImages || [] }
        : {
            title: "",
            published: false,
            body: "",
            featureImages: [],
          },
      aspectRatio: 8 / 6,
      saving: false,
      currentCancelButton: this.cancelButton,
      uploadingFile: false,
    }
  },
  computed: {
    imageFolder() {
      return `press/${this.editedPress.id}`
    },
    ...mapGetters("resources", ["pressCategories"]),
    thumbUrl() {
      if (this.editedPress.featureImages && this.editedPress.featureImages[0] && this.editedPress.featureImages[0].imageUrl)
        return this.editedPress.featureImages[0].imageUrl
      else if (this.editedPress.thumbUrl) return this.editedPress.thumbUrl
      else return ""
    },
  },
  created() {
    if (this.editedPress.eventDate) this.editedPress.eventDate = moments.ToDateTimeString(this.editedPress.eventDate)
    if (this.editedPress.featureImages == undefined) this.editedPress.featureImages = []
  },
  methods: {
    onSave() {
      this.saving = true

      try {
        this.$store.dispatch("cms/press/editPressItem", this.editedPress)
        this.currentCancelButton = "cancelEdit"
        this.$snotify.success("Succesfully updated!")
      } catch (error) {
        this.$snotify.error(error.message, { timeout: 3000 })
      } finally {
        this.saving = false
      }
    },
    onCancelEdit() {
      this.$emit("cancelEdit", this.editedPress)
    },
    onCancelNew() {
      this.$emit("cancelNew", this.editedPress)
    },
    updateSelectedFileUrl: function ({ imageUrl, thumbUrl, featureImageUrl }) {
      this.editedPress.imageUrl = imageUrl
      this.editedPress.thumbUrl = thumbUrl
      this.editedPress.featureImageUrl = featureImageUrl
    },
    fileUploadStarted() {
      console.log("fileUploadStarted")
      this.uploadingFile = true
    },
    fileUploadFinished(newImage) {
      console.log("fileUploadFinished", { newImage })
      this.editedPress.featureImages.push(newImage)
      this.uploadingFile = false
    },
    showUploadErrorMessage(fileName) {
      this.uploadingFile = false
      const errorMessage = `A network error occurred when uploading ${fileName}.`
      this.$snotify.error(errorMessage, { duration: 10000 })
    },
  },
}
</script>

<style lang="scss">
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 400px;
}

.press-img-profile {
  width: 120px;
  height: 120px;
  object-fit: contain;
}
.press-title {
  padding: 0 0 0 1rem;
}
</style>
