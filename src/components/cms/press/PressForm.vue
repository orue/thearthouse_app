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
              <b-form-group horizontal label="Content">
                <!-- <Editor v-model="editedPress.body" :value="editedPress.body" :image-folder="imageFolder" /> -->

                <ckeditor
                  v-model="editedPress.body"
                  :editor="editor"
                  :config="editorConfig"
                  @focus="onFocus($event)"
                  @fileUploadRequest="onFileUploadRequest($event)"
                  @fileUploadResponse="onFileUploadResponse($event)"
                />
              </b-form-group>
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
import ClassicEditor from "@ckeditor/ckeditor5-build-classic"
// import ClassicEditor from "@ckeditor/ckeditor5-editor-classic/src/classiceditor"
// import EssentialsPlugin from "@ckeditor/ckeditor5-essentials/src/essentials"
// import Image from "@ckeditor/ckeditor5-image/src/image"
// import BoldPlugin from "@ckeditor/ckeditor5-basic-styles/src/bold"
// import ItalicPlugin from "@ckeditor/ckeditor5-basic-styles/src/italic"
// import ParagraphPlugin from "@ckeditor/ckeditor5-paragraph/src/paragraph"

import InputControl from "@/components/UI/InputControl"
import DropDown from "@/components/UI/DropDown"
// import Editor from "@/components/UI/Editor"
import ImageUploader from "@/components/UI/ImageUploader"
import { mapGetters } from "vuex"
const moment = require("moment")

export default {
  layout: "dashboard",
  name: "PressForm",

  components: {
    InputControl,
    // Editor,
    DropDown,
    ImageUploader,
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
      // editor: ClassicEditor,
      editor: ClassicEditor,
      editorConfig: {
        // The configuration of the editor.
        // plugins: [EssentialsPlugin, BoldPlugin, ItalicPlugin, Image, ParagraphPlugin],
        // toolbar: {
        //   items: ["bold", "italic", "undo", "redo"],
        // },
      },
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
    onFocus(evt) {
      console.log(evt)
    },
    onContentDom(evt) {
      console.log(evt)
    },
    onDialogDefinition(evt) {
      console.log(evt)
    },
    onFileUploadRequest(evt) {
      console.log(evt)
    },
    onFileUploadResponse(evt) {
      console.log(evt)
    },
  },
}
</script>
<style lang="scss" scoped></style>
