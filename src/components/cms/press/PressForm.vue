<template>
  <section class="forms">
    <div class="row">
      <div class="col-7 grid-margin stretch-card">
        <div class="col-12 grid-margin">
          <div class="card">
            <div class="card-body">
              <h3 class="card-title">
                Press Release
              </h3>
              <form class="forms-sample" @submit.prevent="onSave">
                <div class="col-md-12">
                  <b-form-group horizontal label="Title">
                    <InputControl v-model="editedPress.title" />
                  </b-form-group>
                </div>
                <div class="col-md-12">
                  <b-form-group horizontal label="Subtitle">
                    <InputControl v-model="editedPress.subtitle" />
                  </b-form-group>
                </div>
                <div class="col-md-12">
                  <b-form-group horizontal label="Content">
                    <CKEditor v-model="editedPress.body" :body="editedPress.body" :image-folder="imageFolder" />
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
                  <b-form-group horizontal label="Publish">
                    <b-form-checkbox id="switch" v-model="editedPress.published" variant="success" switch />
                  </b-form-group>
                </div>
                <div class="col-md-12">
                  <b-form-group horizontal label="Event Date">
                    <client-only>
                      <date-picker
                        v-model="editedPress.eventDate"
                        value-type="format"
                        placeholder="Select Date"
                        class="from-control"
                        :format="dateFormat"
                      />
                    </client-only>
                  </b-form-group>
                </div>
                <div class="col-md-12">
                  <b-form-group horizontal label="Category">
                    <DropDown v-model="editedPress.category" :options="pressCategories" />
                  </b-form-group>
                </div>
                <!-- <div class="col-md-12">
                  <b-form-group horizontal label="Author">
                    <InputControl v-model="editedPress.author" />
                  </b-form-group>
                </div> -->
                <hr />
                <div class="col-md-12">
                  <b-form-group horizontal label="Set featured image">
                    <ImageCropper
                      class="cropper"
                      :original-server-image-url="editedPress.imageUrl"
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
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import ImageCropper from "@/components/UI/ImageCropper"
import DropDown from "@/components/UI/DropDown"
import CKEditor from "@/components/UI/CKEditor"
import { mapGetters } from "vuex"
const moment = require("moment")

export default {
  layout: "dashboard",
  name: "PressForm",

  components: {
    InputControl,
    CKEditor,
    DropDown,
    ImageCropper,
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
  },

  data() {
    return {
      editedPress: this.press
        ? { ...this.press }
        : {
            title: "",
            published: false,
            body: "",
          },
      aspectRatio: 8 / 6,
    }
  },
  computed: {
    imageFolder() {
      return `press/${this.editedPress.slug}`
    },
    ...mapGetters("resources", ["pressCategories"]),
    dateFormat() {
      return "MM-DD-YYYY"
    },
  },
  mounted() {
    this.editedPress.eventDate = moment(this.editedPress.eventDate).format(this.dateFormat)
  },
  methods: {
    onSave() {
      this.editedPress.eventDate = moment(this.editedPress.eventDate, this.dateFormat)
      this.$emit("submit", this.editedPress)
    },
    onCancel() {
      this.$router.push("/cms/press")
    },
    updateSelectedFileUrl: function (imageUrl) {
      this.editedPress.imageUrl = imageUrl
      this.$store.dispatch("cms/press/editPressItem", { id: this.editedPress.id, imageUrl })
      this.$store.dispatch("cms/press/createThumbnail", imageUrl).then((thumbnails) => {
        this.editedPress.thumbUrl = thumbnails.thumbUrl
        this.editedPress.featureImageUrl = thumbnails.featureImageUrl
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
