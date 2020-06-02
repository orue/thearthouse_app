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
                  <!-- <br />
                  <h4>Artist: {{ artistName }}</h4>
                  <br /> -->
                  <!-- <DropDown v-model="editedArtwork.artist" title="Artist" :options="artistNames" /> -->
                  <EditorControl :id="editedArtwork.slug" v-model="editedArtwork.description">
                    Description
                  </EditorControl>
                  <ImageUploader
                    title="Cover Image"
                    :original-server-image-url="editedArtwork.coverImageUrl"
                    :target-folder="imageFolder"
                    @localFileChosen="updateSelectedFileUrl"
                  />
                  <InputControl v-model="editedArtwork.publishDate" type="date">
                    Publish Date
                  </InputControl>
                  <DropDown
                    v-model="editedArtwork.classification"
                    :options="classification"
                    title="Classification"
                    :initial-value="editedArtwork.classification"
                  />
                  <DropDown
                    v-model="editedArtwork.medium"
                    :options="medium"
                    title="Medium"
                    :initial-value="editedArtwork.medium"
                  />
                  <CheckBoxList
                    v-model="editedArtwork.categories"
                    :options="artworkCategories"
                    title="Categories"
                    :initial-values="editedArtwork.categories"
                  />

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
          },
    }
  },
  computed: {
    ...mapGetters({ artistNames: "cms/artists/artistNames" }),
    ...mapGetters("resources", ["classification", "medium", "artworkCategories"]),
    artistUrl() {
      return `artists/${this.editedArtwork.artist}`
    },
    imageFolder() {
      return `${this.artistUrl}/artworks/${this.editedArtwork.slug}`
    },
    artistName() {
      if (this.editedArtwork.artist) {
        return this.editedArtwork.artist.name
      } else {
        return ""
      }
    },
  },
  created() {
    this.$store.dispatch("cms/artists/fetchArtists")
  },
  methods: {
    onSave() {
      this.$emit("submit", this.editedArtwork)
    },
    onCancel() {
      this.$router.push("/cms/artworks")
    },
    updateSelectedFileUrl: function (url) {
      this.editedArtwork.coverImageUrl = url
    },
    updateSelection: function (selectedOptions) {
      this.editedArtwork.categories = selectedOptions
    },
  },
}
</script>
