<template>
  <section class="forms">
    <div class="row">
      <div class="col-7 grid-margin stretch-card">
        <div class="col-12 grid-margin">
          <div class="card">
            <div class="card-body">
              <h3 class="card-title">
                Exhibition
              </h3>
              <form class="forms-sample" @submit.prevent="onSave">
                <div class="col-md-12">
                  <b-form-group horizontal label="Title">
                    <InputControl v-model="editedExhibition.title" />
                  </b-form-group>
                </div>
                <div class="col-md-12">
                  <b-form-group horizontal label="Content">
                    <CKEditor v-model="editedExhibition.body" :body="editedExhibition.body" :image-folder="imageFolder" />
                  </b-form-group>
                </div>
                <b-btn variant="success" class="mr-2" type="submit">
                  <span>Save</span>
                </b-btn>
                <b-btn variant="light" @click="onCancel">
                  Cancel
                </b-btn>
              </form>
            </div>
          </div>
        </div>

        <div class="col-md-5 d-flex align-items-stretch">
          <div class="row flex-grow">
            <div class="card">
              <div class="card-body">
                <div class="col-md-12">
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
                </div>
                <hr />
                <div class="col-md-12">
                  <b-form-group horizontal label="Set featured image">
                    <ImageCropper
                      class="cropper"
                      :original-server-image-url="editedExhibition.imageUrl"
                      :aspect-ratio="aspectRatio"
                      :target-folder="imageFolder"
                      @fileUploaded="updateSelectedFileUrl"
                    />
                  </b-form-group>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <DraggableList v-model="editedExhibition.artworks" :title="'Artworks'" />
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import ImageCropper from "@/components/UI/ImageCropper"
import CKEditor from "@/components/UI/CKEditor"
import DraggableList from "@/components/UI/DraggableList"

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
    exhibition: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
  },

  data() {
    return {
      editedExhibition: this.exhibition
        ? { ...this.exhibition }
        : {
            title: "",
            body: "",
          },
      aspectRatio: 4 / 3,
      eventDates: [null, null],
    }
  },
  computed: {
    imageFolder() {
      return `exhibitions/${this.editedExhibition.slug}`
    },
    dateFormat() {
      return "MM-DD-YYYY"
    },
  },
  mounted() {
    this.eventDates = [
      moment(this.editedExhibition.eventStartDate).format(this.dateFormat),
      moment(this.editedExhibition.eventEndDate).format(this.dateFormat),
    ]
  },
  methods: {
    onSave() {
      this.editedExhibition.eventStartDate = moment(this.eventDates[0], this.dateFormat)
      this.editedExhibition.eventEndDate = moment(this.eventDates[1], this.dateFormat)
      this.$emit("submit", this.editedExhibition)
    },
    onCancel() {
      this.$router.push("/cms/exhibitions")
    },
    updateSelectedFileUrl: function (imageUrl) {
      this.editedExhibition.imageUrl = imageUrl
      this.$store.dispatch("cms/exhibitions/editExhibition", { slug: this.editedExhibition.slug, imageUrl })
      this.$store.dispatch("cms/exhibitions/createThumbnail", imageUrl).then((thumbnails) => {
        this.editedExhibition.thumbUrl = thumbnails.thumbUrl
        this.editedExhibition.featureImageUrl = thumbnails.featureImageUrl
      })
    },
  },
}
</script>

<style lang="scss">
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 400px;
}
</style>
