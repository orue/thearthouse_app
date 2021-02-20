<template>
  <section class="form">
    <div class="row">
      <div class="col-10 grid-margi">
        <div class="card">
          <div class="card-body">
            <b-row class="d-flex justify-content-between p-1">
              <nuxt-link v-show="previousArtwork.title" :to="previousArtwork.url" class="text-primary">
                <i class="fas fa-arrow-left" /> {{ previousArtwork.title }}
              </nuxt-link>
              <h2 class="card-title">
                {{ title }}
              </h2>
              <nuxt-link v-show="nextArtwork.title" :to="nextArtwork.url" class="text-primary">
                {{ nextArtwork.title }} <i class="fas fa-arrow-right" />
              </nuxt-link>
            </b-row>
            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img thumbnail rounded="0" :src="editedArtwork.coverImageUrl" class="cms-img-artwork" />
              </div>
              <div class="pl-1">
                <h6 class="mt-3 mt-lg-0">{{ editedArtistAddress.name }}</h6>
                <div class="d-flex align-items-center">
                  <h3 class="mb-0 mr-2 text-muted mt-3 mt-lg-0 pt-2">{{ editedArtwork.title }}</h3>
                </div>
                <div class="d-flex align-items-center">
                  <h4 class="mb-0 mr-2 text-muted mt-3 mt-lg-0 pub-year">{{ editedArtwork.publishYear }}</h4>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="true">
                <b-tab active>
                  <template slot="title"> <i class="ti-eye" />Overview</template>
                  <hr />
                  <div class="form-group row">
                    <div class="col-sm-4">
                      <h6>Basics</h6>
                    </div>
                    <div class="col-sm-4">
                      <InputControl v-model="editedArtwork.title" :title="'Title'" />
                      <YearPicker v-model="editedArtwork.publishYear" :title="'Year Published'" />
                      <InputControl v-model="editedArtwork.materials" :title="'Materials'" />
                      <DropDown v-model="editedArtwork.classification" :options="classification" title="Classification" />
                      <SwitchControl v-model="editedArtwork.isEditioned" :title="'Is this an editioned work?'" />
                      <SwitchControl v-model="editedArtwork.isFramed" :title="'Is the artwork framed?'" />
                    </div>
                  </div>
                  <hr />
                  <div class="form-group row">
                    <div class="col-sm-4">
                      <h6>Size</h6>
                      <p>Units: Inch</p>
                    </div>
                    <div class="col-sm-8">
                      <SizeForm v-model="editedArtwork.size" />
                    </div>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-eye" />Artist Info</template>
                  <div class="form-group row">
                    <div class="col-sm-3">
                      <h6>Artist Info</h6>
                    </div>
                    <div class="col-sm-6">
                      <Address v-model="editedArtistAddress" title="Artist Address" :text-primary-title="false" />
                      <hr />

                      <div class="col-md-12 mb-3">
                        <InputControl v-model="editedArtistInfo.email" :title="'Email'" :prepend="'@'" />
                        <InputControl v-model="editedArtistInfo.artistUrl" :title="'Artist Url'" />
                      </div>
                      <hr />

                      <div class="col-md-12 mb-3">
                        CV / Resume:
                        <a v-show="editedArtwork.cvResume" target="_blank" :href="editedArtwork.cvResume">
                          {{ editedArtwork.cvResume }}
                        </a>
                        <span v-show="!editedArtwork.cvResume"> None uploaded </span>
                      </div>

                      <div class="col-md-12 mb-3">
                        Artist Statement:
                        <span v-show="editedArtwork.artistStatement">
                          <a target="_blank" :href="editedArtwork.artistStatement">
                            {{ editedArtwork.artistStatement.split("/").pop() }}
                          </a>
                        </span>
                        <span v-show="!editedArtwork.artistStatement"> None uploaded </span>
                      </div>
                    </div>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />About the artwork</template>
                  <CKEditor
                    v-model="editedArtwork.description"
                    :body="editedArtwork.description"
                    :image-folder="imageFolder"
                    :title="'Description'"
                  />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-gallery" />Images</template>
                  <b-tabs>
                    <b-tab lazy>
                      <template slot="title"> <i class="ti-gallery" />Upload Images</template>
                      <div class="form-group row">
                        <div class="col-sm-8">
                          <ArtworksImageUploader
                            v-model="editedArtwork.images"
                            :title="'Upload Additional Images'"
                            :target-folder="imageFolder"
                            :dispatch-action="'cms/exhibitions/addSubmissionImage'"
                            @selectedImage="updateSelectedImage"
                            @fileUploadStarted="fileUploadStarted"
                            @fileUploadFinished="fileUploadFinished"
                            @fileUploadError="showUploadErrorMessage"
                          />
                        </div>
                        <div class="col-sm-4">
                          <b-form-group label="Cropper">
                            <ImageCropper
                              title="Cover Image"
                              :original-server-image-url="selectedImageUrl"
                              :target-folder="imageFolder"
                              :show-choose-image-button="false"
                              :aspect-ratio="1"
                              :cover-image-action="'cms/artworks/createCoverImageThumbnail'"
                              :cropped-file-suffix="'_cropped'"
                              @fileUploaded="updateCoverImage"
                            />
                          </b-form-group>
                        </div>
                      </div>
                    </b-tab>
                    <b-tab lazy>
                      <template slot="title"> <i class="ti-gallery" />Image Order</template>
                      <DraggableList
                        v-model="editedArtwork.images"
                        image-field-name="thumbUrl_x180"
                        label-field-name="fileName"
                        title="Choose the order in which the images will appear on the front end."
                        :show-add-more-button="true"
                      />

                      <div class="form-group row" />
                    </b-tab>
                  </b-tabs>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />Review</template>
                  <div class="pb-3">Review Comments:</div>
                  <CKEditor
                    v-model="editedArtwork.reviewComments"
                    :body="editedArtwork.reviewComments"
                    :image-folder="imageFolder"
                    title="Comments"
                    placeholder="Enter review comments here"
                  />
                  <hr />
                  <b-form-group label="Review Status: ">
                    <b-form-radio v-model="editedArtwork.reviewStatus" name="reviewStatus" value="Accepted">
                      Accepted
                    </b-form-radio>
                    <b-form-radio v-model="editedArtwork.reviewStatus" name="reviewStatus" value="Rejected">
                      Rejected
                    </b-form-radio>
                  </b-form-group>
                  <hr />
                  <b-btn
                    variant="primary"
                    :disabled="editedArtwork.reviewStatus === undefined || editedArtwork.dateEmailed !== undefined"
                    @click="sendEmail"
                  >
                    Send Email
                  </b-btn>
                </b-tab>

                <hr />
                <b-btn variant="success" :disabled="saving || uploadingFile" class="mr-2" type="submit"> Save </b-btn>
                <b-btn variant="light" @click="onCancelEdit"> Cancel </b-btn>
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
import SizeForm from "@/components/cms/artworks/SizeForm"
import ImageCropper from "@/components/UI/ImageCropper"
import InputControl from "@/components/UI/InputControl"
import SwitchControl from "@/components/UI/SwitchControl"
import YearPicker from "@/components/UI/YearPicker"
import CKEditor from "@/components/UI/CKEditor"
import DropDown from "@/components/UI/DropDown"
import DraggableList from "@/components/UI/DraggableList"
import Address from "@/components/UI/Address"

import { mapGetters } from "vuex"
import moments from "@/mixins/moments"

export default {
  layout: "dashboard",
  name: "SubmissionArtworkForm",
  components: {
    InputControl,
    ImageCropper,
    SwitchControl,
    YearPicker,
    CKEditor,
    DropDown,
    ArtworksImageUploader,
    DraggableList,
    SizeForm,
    Address,
  },

  props: {
    artwork: {
      type: Object,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    nextArtwork: {
      type: Object,
      required: false,
      default() {
        return { title: "", url: "" }
      },
    },
    previousArtwork: {
      type: Object,
      required: false,
      default() {
        return { title: "", url: "" }
      },
    },
    exhibitionSlug: { type: String, required: true },
  },
  data() {
    return {
      editedArtwork: {},
      editedArtistInfo: {},
      editedArtistAddress: {},
      coverImageUrl: "",
      selectedImageUrl: "",
      saving: false,
      uploadingFile: false,
      size: { height: this.artwork.height, width: this.artwork.width, depth: this.artwork.depth },
    }
  },
  computed: {
    ...mapGetters({ artists: "cms/artists/getAllArtists" }),
    ...mapGetters("resources", ["classification"]),
    ...mapGetters({ artworkImages: "cms/artworks/getArtworkImages" }),
    imageFolder() {
      return `artworks/${this.artwork.id}`
    },
    cmsFormThumbUrl() {
      if (this.editedArtwork.images.length > 0) return this.editedArtwork.images[0].cmsFormThumbUrl
      else return ""
    },
  },
  created() {
    this.refreshContent()
  },
  methods: {
    refreshContent() {
      this.editedArtwork = { ...this.artwork }
      this.editedArtistInfo = { ...this.editedArtwork.artistInfo }
      this.editedArtistAddress = { ...this.editedArtistInfo.address }

      if (this.editedArtwork.publishDate) this.editedArtwork.publishDate = moments.ToString(this.editedArtwork.publishDate)
      this.editedArtwork.imageUrls = Object.keys(this.editedArtwork.images).map((imageName) => {
        return this.editedArtwork.images[imageName].imageUrl
      })

      const coverImageUrl = this.getCoverImage(this.editedArtwork.coverImageUrl).coverImageUrl
      if (coverImageUrl) this.coverImageUrl = coverImageUrl
    },
    getCoverImage(coverImageUrl) {
      const coverImage = this.editedArtwork.images.find((i) => {
        return i.fileName === this.editedArtwork.coverImage
      })
      if (coverImage) return coverImage
      else return { fileName: "", coverImageUrl: "" }
    },
    onSave() {
      this.editedArtwork.height = this.size.height
      this.editedArtwork.width = this.size.width
      this.editedArtwork.depth = this.size.depth

      this.saving = true

      const artworkPayload = {
        ...this.editedArtwork,
        artistInfo: { ...this.editedArtistInfo, address: { ...this.editedArtistAddress } },
      }

      this.$store
        .dispatch("cms/exhibitions/editSubmissionArtwork", {
          exhibitionSlug: this.exhibitionSlug,
          submissionId: this.$route.params.submissionId,
          artwork: artworkPayload,
        })
        .then((newEditedArtwork) => {
          this.editedArtwork = { ...newEditedArtwork }
          this.refreshContent()
          this.$snotify.success("Succesfully updated!")
        })
        .catch((error) => {
          this.$snotify.error(error.message, { duration: 3000 })
        })
        .finally(() => {
          this.saving = false
        })
    },
    onCancelEdit() {
      this.$emit("cancelEdit", this.editedArtwork)
    },
    updateSelectedImage: function (url) {
      this.selectedImageUrl = url
    },
    updateCoverImage: function (image) {
      this.coverImageUrl = image.coverImageUrl
      this.editedArtwork.coverImage = image.fileName
      this.editedArtwork.images = this.artworkImages
    },
    fileUploadStarted() {
      this.uploadingFile = true
    },
    fileUploadFinished() {
      console.log("fileUploadFinished")
      this.uploadingFile = false
    },
    showUploadErrorMessage(fileName) {
      this.uploadingFile = false
      const errorMessage = `A network error occurred when uploading ${fileName}.`
      this.$snotify.error(errorMessage, { duration: 10000 })
    },
    setSubmissionStatus(reviewStatus) {
      this.$store.dispatch("cms/exhibitions/setSubmissionStatus", {
        exhibitionSlug: this.$route.params.slug,
        submissionId: this.$route.params.submissionId,
        artworkId: this.artwork.id,
        reviewStatus: reviewStatus,
        reviewComments: this.editedArtwork.reviewComments,
      })
      this.editedArtwork.reviewStatus = reviewStatus
      this.$snotify.success("Successfully set submission status")
    },
    async sendEmail() {
      try {
        await this.$store.dispatch("cms/exhibitions/sendSubmissionReviewEmail", {
          exhibitionSlug: this.$route.params.slug,
          submissionId: this.$route.params.submissionId,
          artworkId: this.artwork.id,
        })
        this.$snotify.success("Email Sent")
      } catch (error) {
        this.$snotify.error(error.response.data)
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 250px;
}

.cms-img-artwork {
  width: 130px;
  height: 130px;
  object-fit: contain;
}
</style>
