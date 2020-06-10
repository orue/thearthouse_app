<template>
  <div class="col-12 grid-margin">
    <div class="card">
      <div class="card-body">
        <h3 class="card-title">
          Press Release
        </h3>
        <hr />
        <form class="form" @submit.prevent="onSave">
          <div class="row">
            <div class="col-md-8">
              <InputControl v-model="editedPress.title">
                Title
              </InputControl>
            </div>
            <div class="col-md-8">
              <InputControl v-model="editedPress.subtitle">
                Subtitle
              </InputControl>
            </div>
            <div class="col-md-8">
              <InputControl v-model="editedPress.author">
                Author
              </InputControl>
            </div>
            <div class="col-md-4">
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
          </div>
          <div class="row">
            <div class="col-md-8">
              <CKEditor v-model="editedPress.body" :body="editedPress.body" :image-folder="imageFolder" :title="'Content'" />
            </div>
            <div class="col-md-4">
              <b-form-group horizontal label="Category">
                <DropDown v-model="editedPress.category" :options="categories" />
              </b-form-group>
            </div>
          </div>
          <div class="row">
            <div class="col-md-8">
              <b-form-checkbox v-model="editedPress.published" switch>
                Published
              </b-form-checkbox>
            </div>
            <div class="col-md-4">
              <ImageUploader
                title="Cover Image"
                :original-server-image-url="editedPress.featureImageUrl"
                :target-folder="imageFolder"
                @fileUploaded="updateSelectedFileUrl"
              />
              <ImageCropper
                :original-server-image-url="editedPress.featureImageUrl"
                :target-folder="imageFolder"
                @fileUploaded="updateSelectedFileUrl"
              />
            </div>
          </div>
          <hr />
          <b-btn variant="success" class="mr-2" type="submit">
            Save
          </b-btn>
          <b-btn variant="light" @click="onCancel">
            Cancel
          </b-btn>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import ImageCropper from "@/components/UI/ImageCropper"
import DropDown from "@/components/UI/DropDown"
import CKEditor from "@/components/UI/CKEditor"
import ImageUploader from "@/components/UI/ImageUploader"
import { mapGetters } from "vuex"
const moment = require("moment")

export default {
  layout: "dashboard",
  name: "PressForm",

  components: {
    InputControl,
    CKEditor,
    DropDown,
    ImageUploader,
    ImageCropper,
  },

  props: {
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
    }
  },
  computed: {
    imageFolder() {
      return `press/${this.editedPress.slug}`
    },
    ...mapGetters("resources", ["categories"]),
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
    updateSelectedFileUrl: function (url) {
      this.editedPress.featureImageUrl = url
      this.$store.dispatch("cms/press/createThumbnail", url).then((thumbUrl) => {
        this.editedPress.thumbUrl = thumbUrl
      })
    },
    OnCropperChange({ coordinates, canvas }) {
      console.log(coordinates, canvas)
    },
  },
}
</script>
<style lang="scss" scoped></style>
