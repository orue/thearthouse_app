<template>
  <section class="form">
    <div class="row">
      <div class="col-12 grid-margi">
        <div class="row flex-grow">
          <div class="col-md-8 grid-margin stretch-card">
            <div class="card">
              <div class="card-body">
                <h4 class="card-title">
                  artist
                </h4>
                <b-form class="forms-sample" @submit.prevent="onSave">
                  <InputControl v-model="editedArtist.name">
                    Name
                  </InputControl>
                  Gender
                  <DropDown
                    id="artist-gender-dropdown"
                    v-model="editedArtist.gender"
                    :initial-value="editedArtist.gender"
                    :options="gender"
                  />
                  <InputControl v-model="editedArtist.nationality">
                    Nationality
                  </InputControl>
                  <EditorControl :id="editedArtist.slug" v-model="editedArtist.bio">
                    Bio
                  </EditorControl>
                  <b-btn variant="success" class="mr-2" type="submit">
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
import { mapGetters } from "vuex"

export default {
  layout: "dashboard",
  name: "ArtistForm",

  components: {
    InputControl,
    EditorControl,
    DropDown,
  },

  props: {
    artist: {
      type: Object,
      required: false,
      default() {
        return {}
      },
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
  },
  methods: {
    onSave() {
      this.$emit("submit", this.editedArtist)
    },
    onCancel() {
      this.$router.push("/cms/artists")
    },
  },
}
</script>
