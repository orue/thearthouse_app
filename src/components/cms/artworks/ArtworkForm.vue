<template>
  <section class="form">
    <div class="row">
      <div class="col-12 grid-margi">
        <div class="row flex-grow">
          <div class="col-md-8 grid-margin stretch-card">
            <div class="card">
              <div class="card-body">
                <h4 class="card-title">
                  {{ title }}
                </h4>
                <b-form class="forms-sample" @submit.prevent="onSave">
                  <InputControl v-model="editedArtwork.title">
                    Title
                  </InputControl>
                  <DropDown v-model="artistName" title="Artist" :options="artistNames" />
                  <CKEditor
                    v-model="editedArtwork.description"
                    :body="editedArtwork.description"
                    :image-folder="imageFolder"
                    :title="'Description'"
                  />
                  <DropDown v-model="editedArtwork.salesFlag" :options="salesFlagOptions" title="Sales Status" />
                  <b-form-group horizontal label="Event Date">
                    <client-only>
                      <date-picker
                        v-model="editedArtwork.publishDate"
                        value-type="format"
                        placeholder="Select Date"
                        class="from-control"
                        format="MM-DD-YYYY"
                      />
                    </client-only>
                  </b-form-group>
                  <DropDown v-model="editedArtwork.classification" :options="classification" title="Classification" />
                  <DropDown v-model="editedArtwork.medium" :options="medium" title="Medium" />
                  <b-form-group horizontal label="Categories">
                    <CheckBoxList
                      v-model="editedArtwork.categories"
                      :options="artworkCategories"
                      :initial-values="editedArtwork.categories"
                    />
                  </b-form-group>
                  <ArtworksImageUploader
                    v-model="editedArtwork.images"
                    :title="'Upload Artwork Images'"
                    :target-folder="imageFolder"
                    @selectedImage="updateSelectedImage"
                  />
                  <ImageCropper
                    title="Cover Image"
                    :original-server-image-url="coverImageUrl"
                    :target-folder="imageFolder"
                    :show-choose-image-button="false"
                    :aspect-ratio="1"
                    :cropped-file-suffix="'_cropped'"
                    @fileUploaded="updateCoverImageUrl"
                  />

                  <hr />
                  <b-btn variant="success" class="mr-2" type="submit" @click="$emit('submitted', editedArtwork)">
                    Save
                  </b-btn>
                  <b-btn variant="light" @click="onCancel">
                    Cancel
                  </b-btn>
                </b-form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import ArtworksImageUploader from "./ArtworksImageUploader"
import ImageCropper from "@/components/UI/ImageCropper"
import InputControl from "@/components/UI/InputControl"
import CKEditor from "@/components/UI/CKEditor"
import DropDown from "@/components/UI/DropDown"
import CheckBoxList from "@/components/UI/CheckBoxList"
import { mapGetters } from "vuex"
const moment = require("moment")

export default {
  layout: "dashboard",
  name: "ArtworkForm",
  components: {
    InputControl,
    ImageCropper,
    CKEditor,
    DropDown,
    CheckBoxList,
    ArtworksImageUploader,
  },

  props: {
    artwork: {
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
    referrer: {
      type: String,
      required: false,
      default() {
        return "/cms/artworks"
      },
    },
  },
  data() {
    return {
      editedArtwork: this.artwork
        ? { ...this.artwork }
        : {
            title: "",
            artist: { id: "", name: "" },
          },
      artistName: "",
      artistId: "",
      coverImageUrl: "",
    }
  },
  computed: {
    ...mapGetters({ artists: "cms/artists/getAllArtists" }),
    ...mapGetters("resources", ["classification", "medium", "artworkCategories", "salesFlagOptions"]),
    artistUrl() {
      return `artists/${this.artistId}`
    },
    imageFolder() {
      return `${this.artistUrl}/artworks/${this.editedArtwork.slug}`
    },
    artistNames() {
      return this.artists.map((artist) => {
        return artist.name
      })
    },
  },
  created() {
    this.$store.dispatch("cms/artists/fetchArtists")
    if (this.editedArtwork.artist) {
      this.artistName = this.editedArtwork.artist.name
      this.artistId = this.editedArtwork.artist.id
    } else {
      this.artistName = ""
      this.artistId = "undefined"
    }
    this.editedArtwork.publishDate = moment(this.editedArtwork.publishDate).format("MM-DD-YYYY")
  },
  methods: {
    onSave() {
      if (this.artistName) {
        // sync up the artist id with the name
        const artist = this.artists.find((artist) => {
          return artist.name === this.artistName
        })
        if (artist) {
          this.editedArtwork.artist = { id: artist.id, name: artist.name }
        }
      }
      this.editedArtwork.publishDate = moment(this.editedArtwork.publishDate)
      this.$emit("submit", this.editedArtwork, this.referrer)
    },
    onCancel() {
      this.$router.push(this.referrer)
    },
    updateSelectedImage: function (url) {
      this.coverImageUrl = url
    },
    updateCoverImageUrl: async function (url) {
      const thumbs = await this.$store.dispatch("cms/artworks/createCoverImageThumbnails", url)
      let coverImage = this.editedArtwork.images.find((image) => {
        return image.imageUrl === this.coverImageUrl
      })
      coverImage.cmsThumbUrl = thumbs.cmsThumbUrl
      coverImage.coverImageUrl = thumbs.coverImageUrl
      this.editedArtwork.coverImageUrl = url
    },
  },
}
</script>
