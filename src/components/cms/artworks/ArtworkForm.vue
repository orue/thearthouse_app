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
                  <EditorControl :id="editedArtwork.slug" v-model="editedArtwork.description">
                    Description
                  </EditorControl>
                  <DropDown
                    v-model="editedArtwork.salesFlag"
                    :options="salesFlagOptions"
                    title="Sales Status"
                    :initial-value="editedArtwork.salesFlag"
                  />
                  <ImageUploader
                    title="Cover Image"
                    :original-server-image-url="editedArtwork.coverImageUrl"
                    :target-folder="imageFolder"
                    @fileUploaded="updateCoverImageUrl"
                  />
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
                  <b-form-group horizontal label="Classification">
                    <DropDown v-model="editedArtwork.classification" :options="classification" />
                  </b-form-group>
                  <DropDown
                    v-model="editedArtwork.medium"
                    :options="medium"
                    title="Medium"
                    :initial-value="editedArtwork.medium"
                  />
                  <b-form-group horizontal label="Categories">
                    <CheckBoxList
                      v-model="editedArtwork.categories"
                      :options="artworkCategories"
                      :initial-values="editedArtwork.categories"
                    />
                  </b-form-group>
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
import InputControl from "@/components/UI/InputControl"
import EditorControl from "@/components/UI/EditorControl"
import DropDown from "@/components/UI/DropDown"
import CheckBoxList from "@/components/UI/CheckBoxList"
import ImageUploader from "@/components/UI/ImageUploader"
import { mapGetters } from "vuex"
const moment = require("moment")

export default {
  layout: "dashboard",
  name: "ArtworkForm",
  components: {
    InputControl,
    EditorControl,
    ImageUploader,
    DropDown,
    CheckBoxList,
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
    } else {
      this.artistName = ""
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
      this.$emit("submit", this.editedArtwork)
    },
    onCancel() {
      this.$router.push("/cms/artworks")
    },
    updateCoverImageUrl: function (url) {
      this.editedArtwork.coverImageUrl = url
    },
  },
}
</script>
