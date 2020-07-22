<template>
  <section class="form">
    <div class="row">
      <div class="col-10 grid-margi">
        <div class="card">
          <div class="card-body">
            <h2 class="card-title">
              {{ title }}
            </h2>

            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img thumbnail rounded="0" :src="editedArtist.coverImageUrl" class="cms-img-profile" />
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
                    hide-header-close
                    hide-backdrop
                    ok-only
                    class="modal-xl"
                    content-class="shadow"
                    title="Artists Cover Images"
                  >
                    <ArtistsImageSelector
                      v-model="editedArtist.coverImageUrl"
                      :images="coverImages"
                      :show-remove-button="false"
                    />
                  </b-modal>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="true">
                <!-- Info Tab -->
                <b-tab active>
                  <template slot="title"> <i class="ti-user" />General Info</template>
                  <div class="form-group row">
                    <div class="col-sm-6">
                      <InputControl v-model="editedArtist.name" :title="'Name'" />
                    </div>
                    <div class="col-sm-4">
                      <InputControl v-model="editedArtist.email" :title="'Email'" :prepend="'@'" />
                    </div>
                  </div>

                  <div class="form-group row">
                    <div class="col-sm-3">
                      <DatePicker v-model="editedArtist.dateOfBirth" :title="'Date of Birth'" />
                    </div>
                    <div class="col-sm-3">
                      <InputControl v-model="editedArtist.birthPlace" :title="'Place of Birth'" />
                    </div>
                  </div>
                  <div class="form-group row">
                    <div class="col-sm-3">
                      <InputControl v-model="editedArtist.nationality" :title="'Nationality'" />
                    </div>
                    <div class="col-sm-3">
                      <InputControl v-model="editedArtist.basedIn" :title="'Based In'" />
                    </div>
                  </div>
                  <div class="form-group row">
                    <div class="col-sm-3">
                      <DropDown v-model="editedArtist.gender" title="Gender" :options="gender" />
                    </div>
                    <div class="col-sm-3">
                      <SwitchControl v-model="editedArtist.represented" :title="'Represented'" />
                    </div>
                  </div>
                  <div class="form-group row" />
                </b-tab>
                <!-- End Info Tab -->

                <b-tab>
                  <template slot="title"> <i class="ti-eye" /> Overview </template>
                  <CKEditor
                    v-model="editedArtist.overview"
                    :body="editedArtist.overview"
                    :image-folder="targetFolder"
                    :title="'Overview'"
                  />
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
                  <template slot="title"> <i class="ti-palette" /> Behind the Scenes </template>
                  <b-form-group horizontal label="Artist Philosophy">
                    <CKEditor
                      v-model="editedArtist.artistPhilosophy"
                      :body="editedArtist.artistPhilosophy"
                      :image-folder="targetFolder"
                      :title="'Artist\'s Philosophy:'"
                    />
                  </b-form-group>
                  <BTSImageUploader
                    v-model="editedArtist.btsImages"
                    :title="'Upload Behind-the-Scenes Images'"
                    :target-folder="targetFolder"
                    @selectedImage="updateSelectedImage"
                  />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-gallery" /> Artworks </template>
                  <DraggableArtworks v-model="filteredArtworks" :title="'Choose Artwork Order'" />
                </b-tab>
                <hr />
                <b-btn variant="success" class="mr-2" type="submit" @click="$emit('submitted', editedArtist)">
                  Save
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
    <!-- <ArtworksTable :filter-by-artist-slug="editedArtist.slug" :referrer="referrer" /> -->
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import SwitchControl from "@/components/UI/SwitchControl"
import CKEditor from "@/components/UI/CKEditor"
import DropDown from "@/components/UI/DropDown"
import DatePicker from "@/components/UI/DatePicker"
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"
import ArtistsImageSelector from "@/components/cms/artists/ArtistsImageSelector"
import BTSImageUploader from "./BTSImageUploader"
import DraggableArtworks from "./DraggableArtworks"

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
    BTSImageUploader,
    DraggableArtworks,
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
  },
  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks")
  },
  data: function () {
    return {
      editedArtist: {},
      referrer: `/cms/artists/${this.artist.slug}/edit`,
      filteredArtworks: [],
    }
  },
  computed: {
    ...mapState({
      artworks: (state) => {
        return state.cms.artworks.artworks
      },
    }),
    ...mapGetters("resources", ["gender"]),
    targetFolder() {
      return `artists/${this.editedArtist.id}`
    },
    coverImages() {
      return this.filteredArtworks.map((artwork) => {
        return { title: artwork.title, imageUrl: artwork.coverImageUrl }
      })
    },
  },
  created() {
    this.editedArtist = { ...this.artist }
    this.filteredArtworks = this.artworks.filter((artwork) => {
      return artwork.artist.slug === this.artist.slug || artwork.artist.id === this.artist.slug
    })
  },
  methods: {
    onSave() {
      this.$store.dispatch("cms/artworks/updateArtworkOrder", this.editedArtist.id)
      this.$emit("submitted", this.editedArtist)
    },
    onCancel() {
      this.$emit("canceled", this.editedArtist)
    },
    updateSelectedFileUrl: function (url) {
      this.editedArtist.coverImageUrl = url
    },
    updateSelectedImage: function (url) {
      console.log("selected " + url)
    },
  },
}
</script>
<style lang="scss">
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
