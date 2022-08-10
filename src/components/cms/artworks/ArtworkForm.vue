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
                <b-img thumbnail rounded="0" :src="cmsFormThumbUrl" class="cms-img-artwork" />
              </div>
              <div class="pl-1">
                <h6 class="mt-3 mt-lg-0">{{ artistName }}</h6>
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
                  <div class="form-group row">
                    <div class="col-sm-4">
                      <h6>Pricing</h6>
                      <p>USD</p>
                    </div>
                    <div class="col-sm-4">
                      <label>Buy Now Price</label>
                      <b-form-group>
                        <b-input-group>
                          <b-input-group-text slot="prepend" class="bg-secondary text-white">
                            <span>$</span>
                          </b-input-group-text>
                          <b-form-input v-model="editedArtwork.price" placeholder="Buy Now Price" />
                        </b-input-group>
                      </b-form-group>
                      <label>Auction Starting Bid</label>
                      <b-form-group>
                        <b-input-group>
                          <b-input-group-text slot="prepend" class="bg-secondary text-white">
                            <span>$</span>
                          </b-input-group-text>
                          <b-form-input v-model="editedArtwork.startingBid" placeholder="Starting Bid" />
                        </b-input-group>
                      </b-form-group>
                    </div>
                  </div>
                  <hr />
                  <div class="form-group row">
                    <div class="col-sm-4">
                      <h6>Status</h6>
                    </div>
                    <div class="col-sm-4">
                      <DropDown v-model="editedArtwork.salesFlag" :options="salesFlagOptions" title="Availability" />
                      <div v-show="editedArtwork.salesFlag === 'For Sale'">
                        <DropDown v-model="editedArtwork.buyNowFlag" :options="buyNowOptions" title="Buy Now Option" />
                      </div>
                      <div v-show="showShipping">
                        <DropDown v-model="editedArtwork.shippingType" :options="shippingTypes" title="Shipping Type" />
                      </div>
                      <div v-show="showShipping && editedArtwork.shippingType === 'Flat Rate'">
                        <InputControl v-model="editedArtwork.domesticShipping" :title="'Domestic Shipping'" />
                        <InputControl v-model="editedArtwork.internationalShipping" :title="'International Shipping'" />
                      </div>
                      <InputControl v-model="editedArtwork.location" title="Artwork location" />
                      <SwitchControl v-model="editedArtwork.allowLocalPickup" title="Allow local pickup?" />
                    </div>
                  </div>
                  <hr />
                  <div class="form-group row">
                    <div class="col-sm-4">
                      <h6>Basics</h6>
                    </div>
                    <div class="col-sm-4">
                      <DropDown v-model="artistName" title="Artist" :options="artistNames" />
                      <InputControl v-model="editedArtwork.title" :title="'Title'" />
                      <YearPicker v-model="editedArtwork.publishYear" :title="'Year Published'" />
                      <DropDown v-model="editedArtwork.medium" :options="medium" title="Medium" />
                      <InputControl v-model="editedArtwork.materials" :title="'Materials'" />
                      <DropDown v-model="editedArtwork.classification" :options="classification" title="Classification" />
                      <SwitchControl v-model="editedArtwork.isEditioned" :title="'Is this an editioned work?'" />
                    </div>
                  </div>
                  <hr />
                  <div class="form-group row">
                    <div class="col-sm-4">
                      <h6>Size</h6>
                      <p>Units: Inch</p>
                    </div>
                    <div class="col-sm-8">
                      <SizeForm v-model="size" />
                    </div>
                  </div>
                  <hr />
                  <div class="form-group row">
                    <div class="col-sm-4">
                      <h6>Additional Information</h6>
                    </div>
                    <div class="col-sm-4">
                      <InputControl v-model="editedArtwork.series" :title="'Series'" />
                      <SwitchControl v-model="editedArtwork.isFramed" :title="'Is the artwork framed?'" />
                      <InputControl v-model="editedArtwork.signature" :title="'Signature'" />
                      <SwitchControl
                        v-model="editedArtwork.hasCertificateOfAuthenticity"
                        :title="'Does this artwork include a certificate of authenticity?'"
                      />
                    </div>
                  </div>
                </b-tab>

                <b-tab>
                  <template slot="title"> <i class="ti-check-box" />Categories</template>
                  <b-form-group horizontal label="Categories">
                    <CheckBoxList
                      v-model="editedArtwork.categories"
                      :options="artworkCategories"
                      :initial-values="editedArtwork.categories"
                    />
                  </b-form-group>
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
                            :dispatch-action="'cms/artworks/addImage'"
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
                        image-field-name="cmsTableThumbUrl"
                        label-field-name="fileName"
                        title="Choose the order in which the images will appear on the front end."
                        :show-add-more-button="true"
                      />

                      <div class="form-group row" />
                    </b-tab>
                    <b-tab lazy>
                      <template slot="title"> <i class="ti-gallery" />Video</template>
                      <div>
                        <p>Paste the video URL here and click SAVE when done editing.</p>
                        <InputControl v-model="editedArtwork.videoUrl" />
                      </div>
                      <div class="form-group row" />
                    </b-tab>
                  </b-tabs>
                </b-tab>

                <hr />
                <b-btn variant="success" :disabled="saving || uploadingFile" class="mr-2" type="submit"> Save </b-btn>
                <b-btn v-show="currentCancelButton === 'cancelEdit'" variant="light" @click="onCancelEdit"> Cancel </b-btn>
                <b-btn v-show="currentCancelButton === 'cancelNew'" variant="light" @click="onCancelNew"> Cancel </b-btn>
                <b-btn v-show="artistSlug" variant="primary" @click="addAnother">
                  Add another artwork for {{ artistName || artistSlug }}
                </b-btn>
                <b-btn variant="danger" @click="onDelete"> delete this artwork </b-btn>
              </b-tabs>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import ArtworksImageUploader from "./ArtworksImageUploader"
import SizeForm from "./SizeForm"
import ImageCropper from "@/components/UI/ImageCropper"
import InputControl from "@/components/UI/InputControl"
import SwitchControl from "@/components/UI/SwitchControl"
import YearPicker from "@/components/UI/YearPicker"
import CKEditor from "@/components/UI/CKEditor"
import DropDown from "@/components/UI/DropDown"
import CheckBoxList from "@/components/UI/CheckBoxList"
import DraggableList from "@/components/UI/DraggableList"

import { mapGetters } from "vuex"
import moments from "@/mixins/moments"

export default {
  layout: "dashboard",
  name: "ArtworkForm",
  components: {
    InputControl,
    ImageCropper,
    SwitchControl,
    YearPicker,
    CKEditor,
    DropDown,
    CheckBoxList,
    ArtworksImageUploader,
    DraggableList,
    SizeForm,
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
      editedArtwork: { ...this.artwork },
      artistName: "",
      artistSlug: "",
      coverImageUrl: "",
      selectedImageUrl: "",
      saving: false,
      uploadingFile: false,
      currentCancelButton: this.cancelButton,
      size: { height: this.artwork.height, width: this.artwork.width, depth: this.artwork.depth },
    }
  },
  computed: {
    ...mapGetters({ artists: "cms/artists/getAllArtists" }),
    ...mapGetters("resources", [
      "classification",
      "medium",
      "artworkCategories",
      "salesFlagOptions",
      "buyNowOptions",
      "shippingTypes",
    ]),
    ...mapGetters({ artworkImages: "cms/artworks/getArtworkImages" }),
    showShipping() {
      return ["For Sale", "Auction"].includes(this.editedArtwork.salesFlag)
    },
    artistUrl() {
      return `artists/${this.artistSlug}`
    },
    imageFolder() {
      return `artworks/${this.artwork.id}`
    },
    artistNames() {
      return this.artists.map((artist) => {
        return artist.name
      })
    },
    cmsFormThumbUrl() {
      if (this.editedArtwork.images.length > 0) return this.editedArtwork.images[0].cmsFormThumbUrl
      else return ""
    },
  },
  watch: {
    artistName() {
      const artist = this.artists.find((artist) => {
        return artist.name === this.artistName
      })
      if (artist) this.artistSlug = artist.slug
    },
    editedArtwork() {
      if (this.editedArtwork.salesFlag !== "For Sale") {
        this.editedArtwork.buyNowFlag = ""
        this.editedArtwork.shippingType = ""
        this.editedArtwork.domesticShipping = ""
        this.editedArtwork.internationalShipping = ""
      }
    },
  },
  created() {
    this.$store.dispatch("cms/artists/fetchArtists")
    this.refreshContent()
  },
  methods: {
    refreshContent() {
      if (this.editedArtwork.artist) {
        this.artistName = this.editedArtwork.artist.name
        this.artistSlug = this.editedArtwork.artist.slug
      } else {
        this.artistName = ""
        this.artistSlug = "undefined"
      }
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
    async onSave() {
      this.editedArtwork.height = this.size.height
      this.editedArtwork.width = this.size.width
      this.editedArtwork.depth = this.size.depth

      this.saving = true
      if (this.artistName) {
        // sync up the artist id with the name
        const artist = this.artists.find((artist) => {
          return artist.name === this.artistName
        })
        if (artist) {
          this.editedArtwork.artist = { slug: artist.slug, name: artist.name }
        }
      }
      this.editedArtwork.publishDate = moments.ToDateMoment(this.editedArtwork.publishDate)

      try {
        const newEditedArtwork = await this.$store.dispatch("cms/artworks/editArtwork", this.editedArtwork)
        this.currentCancelButton = "cancelEdit"
        this.editedArtwork = { ...newEditedArtwork }
        this.$snotify.success("Succesfully updated!")
      } catch (error) {
        this.$snotify.error(error.message, { duration: 3000 })
      }

      this.saving = false
    },
    onCancelEdit() {
      this.$emit("cancelEdit", this.editedArtwork)
    },
    onCancelNew() {
      this.$emit("cancelNew", this.editedArtwork)
    },
    async onDelete() {
      try {
        const value = await this.$bvModal.msgBoxConfirm(
          `Are you sure you want to remove the artwork "${this.artwork.title}"?`,
          {
            title: "Delete Confirmation",
            size: "md",
            buttonSize: "sm",
            okVariant: "danger",
            okTitle: "YES",
            cancelTitle: "NO",
            headerBgVariant: "danger",
            headerTextVariant: "light",
            noCloseOnBackdrop: true,
            hideBackdrop: true,
            contentClass: "shadow",
          }
        )
        if (value) {
          await this.$store.dispatch("cms/artworks/deleteArtwork", this.artwork)
          this.$emit("cancelEdit", this.artwork)
        }
      } catch (error) {
        console.error(error)
      }
    },
    async addAnother() {
      this.onSave()
        .then((_) => {
          this.$store
            .dispatch("cms/artworks/addArtwork", {
              title: "",
              artist: { slug: this.artistSlug, name: this.artistName },
              images: [],
              isEditioned: false,
              isFramed: false,
            })
            .then((_) => {
              this.$snotify.success(`Created a new artwork for ${this.artistName}`)
            })
            .catch((error) => {
              this.$snotify.error(error.message)
            })
        })
        .catch((error) => {
          this.$snotify.error(error.message)
        })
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
      console.log("fileUploadStarted")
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
