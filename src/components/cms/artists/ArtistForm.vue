<template>
  <section class="form">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <h2 class="card-title">
              {{ title }}
            </h2>

            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img thumbnail rounded="0" :src="coverImage.imageUrl" class="cms-img-profile" />
              </div>
              <div class="cms-artits-title">
                <h3 class="mt-3 mt-lg-0">{{ editedArtist.name }}</h3>
                <div class="d-flex align-items-center">
                  <h5 class="mb-0 mr-2 text-muted mt-3 mt-lg-0">{{ editedArtist.nationality }}</h5>
                </div>
                <div class="d-flex align-items-center">
                  <a class="modal-link" href="#" @click="$bvModal.show('modal-cover-img')">Select a Cover</a>
                  <b-modal
                    id="modal-cover-img"
                    button-size="sm"
                    size="lg"
                    hide-backdrop
                    ok-only
                    class="modal-xl"
                    content-class="shadow"
                    title="Artist Cover Images"
                  >
                    <ArtistsImageSelector v-model="coverImage" :images="coverImages" />
                  </b-modal>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="true">
                <!-- Info Tab -->
                <b-tab active>
                  <template slot="title"> <i class="ti-eye" />Overview</template>
                  <div class="form-group row">
                    <div class="col-sm-3">
                      <h6>General Info</h6>
                    </div>
                    <div class="col-sm-6">
                      <InputControl v-model="editedArtist.name" :title="'Name'" />
                      <InputControl v-model="editedArtist.email" :title="'Email'" :prepend="'@'" />
                      <hr />
                      <DatePicker v-model="editedArtist.dateOfBirth" :title="'Date of Birth'" />
                      <InputControl v-model="editedArtist.birthPlace" :title="'Place of Birth'" />
                      <InputControl v-model="editedArtist.nationality" :title="'Nationality'" />
                      <InputControl v-model="editedArtist.basedIn" :title="'Based In'" />
                      <DropDown v-model="editedArtist.gender" title="Gender" :options="gender" />
                      <SwitchControl v-model="editedArtist.represented" :title="'Represented'" />
                      <SwitchControl v-model="editedArtist.isPublished" :title="'Published'" />
                    </div>
                  </div>
                </b-tab>
                <!-- End Info Tab -->

                <b-tab>
                  <template slot="title"> <i class="ti-menu-alt" /> Related Categories </template>
                  <DraggableCategories v-model="editedArtist.artworkCategories" :title="'Related Categories'" />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-file" /> Bio </template>
                  <CKEditor
                    v-model="editedArtist.bio"
                    :body="editedArtist.bio"
                    :image-folder="targetFolder"
                    :title="'Bio'"
                  />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-file" /> CV </template>
                  <CKEditor v-model="editedArtist.cv" :body="editedArtist.cv" :image-folder="targetFolder" :title="'CV'" />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" /> Artist Statement </template>
                  <CKEditor
                    v-model="editedArtist.artistStatement"
                    :body="editedArtist.artistStatement"
                    :image-folder="targetFolder"
                    :title="'Artist Statement'"
                  />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-gallery" /> Artworks </template>
                  <DraggableList
                    v-model="publishedArtworks"
                    :all-artworks="completedArtworks"
                    image-field-name="cmsTableThumbUrl"
                    label-field-name="title"
                    title="Choose the order in which this artist's published artworks will appear on the front end."
                    :show-remove-button="true"
                    :show-add-more-button="true"
                    @RemoveObject="unpublishArtwork"
                  />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-palette" /> Behind the Scenes </template>
                  <b-tabs lazy>
                    <b-tab active>
                      <template slot="title"> <i class="ti-pencil-alt" /> Artist Philosophy </template>
                      <CKEditor
                        v-model="editedArtist.btsArtistPhilosophy"
                        :body="editedArtist.btsArtistPhilosophy"
                        :image-folder="targetFolder"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-gallery" /> Images </template>
                      <BTSImageCaptions
                        v-model="editedArtist.btsImages"
                        :title="'Upload Behind-the-Scenes Images'"
                        :target-folder="targetFolder"
                        @selectedImage="updateSelectedImage"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-gallery" /> Image Order </template>
                      <DraggableList
                        v-model="editedArtist.btsImages"
                        image-field-name="frontEndThumbUrl"
                        label-field-name="caption"
                        title="Choose the order in which the images will be shown on the front end."
                        :show-add-more-button="false"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-gallery" /> Profile Image </template>
                      <div class="col-sm-4">
                        <ImageCropper
                          :title="'Cover Image'"
                          :original-server-image-url="editedArtist.btsProfileImage.imageUrl"
                          :target-folder="btsImageFolder"
                          :show-choose-image-button="true"
                          :aspect-ratio="1"
                          :cover-image-action="'cms/artists/createProfileImage'"
                          :cropped-file-suffix="'_cropped'"
                          @fileUploaded="updateProfileImage"
                        />
                      </div>
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-youtube" /> Recent Media</template>
                      <InputControl v-model="editedArtist.btsRecentMediaHeader" title="Recent Media Header" />
                      <hr />
                      <div class="col-sm-3">
                        <h6>Recent Media Type</h6>
                      </div>
                      <div class="col-sm-3">
                        Article
                        <b-form-checkbox
                          v-model="editedArtist.btsHasVideo"
                          class="video-switch"
                          label="Form-checkbox"
                          switch
                        >
                          Video
                        </b-form-checkbox>
                      </div>
                      <hr />
                      <div v-show="editedArtist.btsHasVideo">
                        <p>
                          Paste the video URL here and click SAVE when done editing.
                        </p>
                        <InputControl v-model="editedArtist.btsVideoUrl" />
                      </div>
                      <div v-show="!editedArtist.btsHasVideo">
                        <CKEditor
                          v-model="editedArtist.btsRecentMediaContent"
                          :body="editedArtist.btsRecentMediaContent"
                          :image-folder="targetFolder"
                          placeholder="Add recent media content here"
                        />
                      </div>
                    </b-tab>
                  </b-tabs>
                </b-tab>

                <hr />
                <b-btn variant="success" :disabled="saving" class="mr-2" type="submit">
                  Save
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
import SwitchControl from "@/components/UI/SwitchControl"
import CKEditor from "@/components/UI/CKEditor"
import DropDown from "@/components/UI/DropDown"
import DatePicker from "@/components/UI/DatePicker"
import ArtistsImageSelector from "@/components/cms/artists/ArtistsImageSelector"
import BTSImageCaptions from "./BTSImageCaptions"
import DraggableList from "@/components/UI/DraggableList"
import DraggableCategories from "./DraggableCategories"
import ImageCropper from "@/components/UI/ImageCropper"

import { mapGetters, mapState } from "vuex"

export default {
  layout: "dashboard",
  name: "ArtistForm",

  components: {
    InputControl,
    SwitchControl,
    CKEditor,
    DropDown,
    DatePicker,
    ArtistsImageSelector,
    BTSImageCaptions,
    DraggableList,
    DraggableCategories,
    ImageCropper,
  },

  props: {
    artist: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
    title: {
      type: String,
      required: true,
    },
    cancelButton: {
      type: String,
      required: false,
      default() {
        return "cancelEdit"
      },
    },
  },
  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks", {})
  },
  data: function () {
    return {
      editedArtist: {},
      publishedArtworks: [],
      artworksToUnpublish: [],
      saving: false,
      coverImage: {},
      selectedImageUrl: "",
      currentCancelButton: this.cancelButton,
    }
  },
  computed: {
    ...mapState({
      artworks: (state) => {
        return state.cms.artworks.artworks
      },
    }),
    ...mapGetters("resources", ["gender"]),
    completedArtworks() {
      return this.artworks.filter((a) => a.isCompleted)
    },
    targetFolder() {
      return `artists/${this.editedArtist.id}`
    },
    coverImages() {
      return this.artworks
        .filter((artwork) => {
          return artwork.coverImage !== undefined && artwork.images[artwork.coverImage] !== undefined
        })
        .map((artwork) => {
          return { artworkId: artwork.id, title: artwork.title, imageUrl: artwork.images[artwork.coverImage].coverImageUrl }
        })
    },
    btsImageFolder() {
      return `${this.targetFolder}/behindTheScenes`
    },
  },
  created() {
    this.editedArtist = { ...this.artist, artworkCategories: this.artist.artworkCategories }
    this.coverImage = { imageUrl: this.artist.coverImageUrl }
    if (this.editedArtist.btsProfileImage && this.editedArtist.btsProfileImage.imageUrl) {
      this.selectedImageUrl = this.editedArtist.btsProfileImage.imageUrl
    }
    this.publishedArtworks = this.artworks.filter((a) => a.isPublished)
  },
  methods: {
    async onSave() {
      this.saving = true
      try {
        this.editedArtist.coverImageArtworkId = this.coverImage.artworkId
        await this.$store.dispatch("cms/artworks/updateArtworkOrder", {
          artistId: this.editedArtist.id,
          artworks: this.publishedArtworks,
        })
        await this.$store.dispatch("cms/artworks/unpublishArtworks", {
          artistId: this.editedArtist.id,
          artworksToUnpublish: this.artworksToUnpublish,
        })
        await this.$store.dispatch("cms/artists/editArtist", {
          ...this.editedArtist,
          publishedArtworksCount: this.publishedArtworks.length,
        })
        this.currentCancelButton = "cancelEdit"
        this.$snotify.success("Succesfully updated!")
      } catch (error) {
        this.$snotify.error(error.message, { timeout: 3000 })
      } finally {
        this.saving = false
      }
    },
    onCancelEdit() {
      this.$emit("cancelEdit", this.editedArtist)
    },
    onCancelNew() {
      this.$emit("cancelNew", this.editedArtist)
    },
    updateSelectedFileUrl: function (url) {
      this.editedArtist.coverImageUrl = url
    },
    updateSelectedImage: function (url) {
      this.selectedImageUrl = url
    },
    updateProfileImage(image) {
      this.editedArtist.btsProfileImage = image
    },
    unpublishArtwork(artwork) {
      this.artworksToUnpublish.push(artwork)
    },
  },
}
</script>
<style lang="scss" scoped>
.video-switch {
  display: inline;
}

.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 500px;
}

.cms-img-profile {
  width: 130px;
  height: 130px;
}
.cms-artits-title {
  padding: 1rem;
}

.modal-link {
  padding-top: 2.1875rem;
}
</style>
