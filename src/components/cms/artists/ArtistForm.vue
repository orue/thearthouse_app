<template>
  <section class="form">
    <div class="row">
      <div class="col-10 grid-margi">
        <div class="card">
          <div class="card-body">
            <h4 class="card-title">
              {{ title }}
            </h4>

            <h2 class="card title">
              {{ editedArtist.name }}
            </h2>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3">
                <b-tab active>
                  <template slot="title"> <i class="ti-home" />Info </template>
                  <InputControl v-model="editedArtist.name">
                    Name
                  </InputControl>
                  <InputControl v-model="editedArtist.email">
                    Email
                  </InputControl>
                  <b-form-checkbox v-model="editedArtist.represented" switch>
                    Represented
                  </b-form-checkbox>
                  <DropDown v-model="editedArtist.gender" title="Gender" :options="gender" />
                  <InputControl v-model="editedArtist.nationality">
                    Nationality
                  </InputControl>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-file" /> Cover Image </template>
                  <ImageSelector :images="coverImages" />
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
                  <template slot="title"> <i class="ti-file" /> Overview </template>
                  <CKEditor
                    v-model="editedArtist.overview"
                    :body="editedArtist.overview"
                    :image-folder="targetFolder"
                    :title="'Overview'"
                  />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-file" /> Artist Statement </template>
                  <CKEditor
                    v-model="editedArtist.artistStatement"
                    :body="editedArtist.artistStatement"
                    :image-folder="targetFolder"
                    :title="'Artist Statement'"
                  />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-file" /> CV </template>
                  <CKEditor v-model="editedArtist.cv" :body="editedArtist.cv" :image-folder="targetFolder" :title="'CV'" />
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
    <!-- <ArtworksTable :filter-by-artist-id="editedArtist.id" :referrer="referrer" /> -->
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import CKEditor from "@/components/UI/CKEditor"
import DropDown from "@/components/UI/DropDown"
import ImageSelector from "@/components/UI/ImageSelector"
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"
import { mapGetters, mapState } from "vuex"

export default {
  layout: "dashboard",
  name: "ArtistForm",

  components: {
    InputControl,
    CKEditor,
    DropDown,
    ImageSelector,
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
      return this.artworks
        .filter((artwork) => {
          return artwork.artist.id === this.artist.id
        })
        .map((artwork) => {
          return { title: artwork.title, imageUrl: artwork.coverImageUrl }
        })
    },
  },
  created() {
    this.editedArtist = { ...this.artist }
    this.coverImages = this.$store.state.cms.artists.artworkCoverImages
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
<style lang="scss">
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 700px;
}
</style>
