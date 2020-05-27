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
                  <SwitchButton v-model="editedArtist.represented" title="Represented" />
                  <DropDown
                    id="artist-gender-dropdown"
                    v-model="editedArtist.gender"
                    :initial-value="editedArtist.gender"
                    :options="gender"
                    title="Gender"
                  />
                  <InputControl v-model="editedArtist.nationality">
                    Nationality
                  </InputControl>
                  <EditorControl :id="editedArtist.slug" v-model="editedArtist.bio">
                    Bio
                  </EditorControl>
                  <EditorControl :id="editedArtist.slug" v-model="editedArtist.overview">
                    Overview
                  </EditorControl>
                  <EditorControl :id="editedArtist.slug" v-model="editedArtist.artistStatement">
                    Artist Statement
                  </EditorControl>
                  <EditorControl :id="editedArtist.slug" v-model="editedArtist.cv">
                    CV
                  </EditorControl>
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
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import EditorControl from "@/components/UI/EditorControl"
import DropDown from "@/components/UI/DropDown"
import SwitchButton from "@/components/UI/SwitchButton"
import ImageUploader from "@/components/UI/ImageUploader"
import { mapGetters } from "vuex"

export default {
  layout: "dashboard",
  name: "ArtistForm",

  components: {
    InputControl,
    EditorControl,
    DropDown,
    SwitchButton,
    ImageUploader,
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

  data() {
    return {
      editedArtist: this.artist
        ? { ...this.artist }
        : {
            name: "",
          },
    }
  },
  computed: {
    ...mapGetters("resources", ["gender"]),
    targetFolder() {
      return `artists/${this.editedArtist.id}`
    },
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
