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
                  <InputControl v-model="editedArtist.name">
                    Name
                  </InputControl>
                  <InputControl v-model="editedArtist.email">
                    Email
                  </InputControl>
                  <ImageUploader
                    title="Cover Image"
                    :original-server-image-url="editedArtist.coverImageUrl"
                    :target-folder="targetFolder"
                    @fileUploaded="updateSelectedFileUrl"
                  />
                  <b-form-checkbox v-model="editedArtist.represented" switch>
                    Represented
                  </b-form-checkbox>
                  <DropDown v-model="editedArtist.gender" title="Gender" :options="gender" />
                  <InputControl v-model="editedArtist.nationality">
                    Nationality
                  </InputControl>
                  <CKEditor
                    v-model="editedArtist.bio"
                    :body="editedArtist.bio"
                    :image-folder="targetFolder"
                    :title="'Bio'"
                  />
                  <CKEditor
                    v-model="editedArtist.overview"
                    :body="editedArtist.overview"
                    :image-folder="targetFolder"
                    :title="'Overview'"
                  />
                  <CKEditor
                    v-model="editedArtist.artistStatement"
                    :body="editedArtist.artistStatement"
                    :image-folder="targetFolder"
                    :title="'Artist Statement'"
                  />
                  <CKEditor v-model="editedArtist.cv" :body="editedArtist.cv" :image-folder="targetFolder" :title="'CV'" />
                  <b-btn variant="success" class="mr-2" type="submit" @click="$emit('submitted', editedArtist)">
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
    <ArtworksTable :filter-by-artist-id="editedArtist.id" :referrer="referrer" />
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import CKEditor from "@/components/UI/CKEditor"
import DropDown from "@/components/UI/DropDown"
import ImageUploader from "@/components/UI/ImageUploader"
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"
import { mapGetters } from "vuex"

export default {
  layout: "dashboard",
  name: "ArtistForm",

  components: {
    InputControl,
    CKEditor,
    DropDown,
    ImageUploader,
    ArtworksTable,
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
      referrer: `/cms/artists/${this.artist.id}/edit`,
    }
  },
  computed: {
    ...mapGetters("resources", ["gender"]),
    targetFolder() {
      return `artists/${this.editedArtist.id}`
    },
  },
  created() {
    this.editedArtist = { ...this.artist }
  },
  methods: {
    onSave() {
      this.$emit("submit", this.editedArtist)
    },
    onCancel() {
      this.$router.push("/cms/artists")
    },
    updateSelectedFileUrl: function (url) {
      this.editedArtist.coverImageUrl = url
    },
  },
}
</script>
