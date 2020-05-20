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
                  <EditorControl :id="editedArtist.slug" v-model="editedArtist.body">
                    Content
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

export default {
  layout: "dashboard",
  name: "ArtistForm",

  components: {
    InputControl,
    EditorControl,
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
            title: "",
          },
    }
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
