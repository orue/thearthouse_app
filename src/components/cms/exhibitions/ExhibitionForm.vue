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
                <p class="mt-3 mt-lg-0">Event Date: {{ editedExhibition.eventDate }}</p>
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
                      <hr />
                      <DatePicker v-model="editedExhibition.eventDate" :title="'Event Date'" />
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
                <b-btn variant="success" class="mr-2" type="submit">
                  <span>Save</span>
                </b-btn>
                <b-btn variant="light" @click="onCancel">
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
import DatePicker from "@/components/UI/DatePicker"
import DraggableList from "@/components/UI/DraggableList"

import { mapGetters } from "vuex"

export default {
  layout: "dashboard",
  name: "ExhibitionForm",

  components: {
    InputControl,
    CKEditor,
    ImageCropper,
    DatePicker,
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
    }
  },
  computed: {
    imageFolder() {
      return `exhibitions/${this.editedExhibition.id}`
    },
  },
  methods: {
    onSave() {
      this.$emit("submit", this.editedExhibition)
    },
    onCancel() {
      this.$emit("cancel", this.editedExhibition)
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
