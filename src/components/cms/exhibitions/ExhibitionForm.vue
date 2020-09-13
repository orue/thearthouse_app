<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <h3 class="card-title">
              {{ title }}
            </h3>
            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img thumbnail rounded="0" :src="editedExhibition.thumbUrl" class="exhibition-img-profile" />
              </div>
              <div class="exhibition-title">
                <p class="mt-3 mt-lg-0">Event Dates: {{ eventDates[0] }} - {{ eventDates[1] }}</p>
                <div class="d-flex align-items-center">
                  <h3 class="mb-0 mr-2 text-muted mt-3 mt-lg-0">{{ editedExhibition.title }}</h3>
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
                      <InputControl v-model="editedExhibition.title" :title="'Title'" />
                      <InputControl v-model="editedExhibition.subtitle" :title="'Subtitle'" />
                      <InputControl v-model="editedExhibition.venue" :title="'Venue'" />
                      <hr />
                      <b-form-group horizontal label="Event Dates">
                        <client-only>
                          <date-picker
                            v-model="eventDates"
                            range
                            value-type="format"
                            placeholder="Select Dates"
                            class="from-control"
                            :format="dateFormat"
                          />
                        </client-only>
                      </b-form-group>

                      <b-form-group horizontal label="Publish">
                        <b-form-checkbox id="switch" v-model="editedExhibition.published" variant="success" switch />
                      </b-form-group>
                    </div>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />Content</template>
                  <div class="col-md-12">
                    <b-form-group horizontal label="Content">
                      <CKEditor v-model="editedExhibition.body" :body="editedExhibition.body" :image-folder="imageFolder" />
                    </b-form-group>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-image" />Featured Image</template>
                  <div class="col-md-6">
                    <b-form-group horizontal label="Set featured image">
                      <ImageCropper
                        class="cropper"
                        :original-server-image-url="editedExhibition.imageUrl"
                        :aspect-ratio="aspectRatio"
                        :target-folder="imageFolder"
                        :cover-image-action="'cms/exhibitions/createThumbnails'"
                        @fileUploaded="updateSelectedFileUrl"
                      />
                    </b-form-group>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-image" />Artworks</template>
                  <DraggableList v-model="editedExhibition.artworks" :title="'Artworks'" />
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
import InputControl from "@/components/UI/InputControl"
import ImageCropper from "@/components/UI/ImageCropper"
import CKEditor from "@/components/UI/CKEditor"
import DraggableList from "./DraggableList"

import { mapGetters } from "vuex"
const moment = require("moment")

export default {
  layout: "dashboard",
  name: "ExhibitionForm",

  components: {
    InputControl,
    CKEditor,
    ImageCropper,
    DraggableList,
  },

  props: {
    title: {
      type: String,
      required: true,
    },
    exhibition: {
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
      editedExhibition: this.exhibition
        ? { ...this.exhibition }
        : {
            title: "",
            published: false,
            body: "",
          },
      aspectRatio: 8 / 6,
      eventDates: [null, null],
      saving: false,
      currentCancelButton: this.cancelButton,
    }
  },
  computed: {
    imageFolder() {
      return `exhibitions/${this.editedExhibition.id}`
    },
    dateFormat() {
      return "MM-DD-YYYY"
    },
  },
  created() {
    if (this.exhibition.eventStartDate) this.eventDates[0] = moment(this.exhibition.eventStartDate).format(this.dateFormat)
    if (this.exhibition.eventEndDate) this.eventDates[1] = moment(this.exhibition.eventEndDate).format(this.dateFormat)
  },
  methods: {
    async onSave() {
      this.saving = true
      try {
        this.editedExhibition.eventStartDate = moment(this.eventDates[0], this.dateFormat)
        this.editedExhibition.eventEndDate = moment(this.eventDates[1], this.dateFormat)
        this.$store.dispatch("cms/exhibitions/editExhibition", this.editedExhibition)
        this.currentCancelButton = "cancelEdit"
        this.$snotify.success("Succesfully updated!")
      } catch (error) {
        this.$snotify.error(error.message, { timeout: 3000 })
      }
      this.saving = false
    },
    onCancelEdit() {
      this.$emit("cancelEdit", this.editedExhibition)
    },
    onCancelNew() {
      this.$emit("cancelNew", this.editedExhibition)
    },
    updateSelectedFileUrl: function ({ imageUrl, thumbUrl, featureImageUrl }) {
      this.editedExhibition.imageUrl = ""
      this.editedExhibition.thumbUrl = ""
      this.editedExhibition.featureImageUrl = ""

      this.$nextTick(() => {
        this.editedExhibition.imageUrl = imageUrl
        this.editedExhibition.thumbUrl = thumbUrl
        this.editedExhibition.featureImageUrl = featureImageUrl
      })
    },
  },
}
</script>

<style lang="scss">
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 400px;
}

.exhibition-img-profile {
  width: 130px;
  height: 130px;
}
.exhibition-title {
  padding: 0 0 0 1rem;
}
</style>
