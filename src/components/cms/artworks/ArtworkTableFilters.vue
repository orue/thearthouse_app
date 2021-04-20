<template>
  <div>
    <b-btn class="btn btn-success rounded-0 text-white" @click="$bvModal.show('modal-show-filters')">
      <i class="fas fa-filter" />
      <span>filters</span>
    </b-btn>

    <b-modal
      id="modal-show-filters"
      header-bg-variant="success"
      header-text-variant="light"
      button-size="sm"
      ok-title="Apply"
      ok-variant="success"
      cancel-title="Clear All"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Filters"
      @hide="onModalHide"
    >
      <form ref="form" @submit.stop.prevent="handleNext">
        <DropDown v-model="artistFilter" title="Artist" :options="artistNames" />
        <hr />
        <InputControl v-model="artworkFilter" title="Artwork Title" />
        <b-form-group label="Completed Artworks">
          <b-form-checkbox-group
            v-model="completedArtworksSelections"
            label="Completed Artworks"
            :options="completedArtworksOptions"
          />
        </b-form-group>
        <hr />
        <b-form-group label="Published Artworks">
          <b-form-checkbox-group
            v-model="publishedArtworksSelections"
            label="Published Artworks"
            :options="publishedArtworksOptions"
          />
        </b-form-group>
        <hr />
      </form>
    </b-modal>
  </div>
</template>

<script>
import DropDown from "@/components/UI/DropDown"
import InputControl from "@/components/UI/InputControl"
import { mapGetters } from "vuex"

export default {
  name: "ArtworkFilters",
  components: { DropDown, InputControl },
  props: {
    initialArtistSlug: { type: String, required: false, default: "" },
    initialCompleted: { type: Boolean, required: false, default: undefined },
    initialPublished: { type: Boolean, required: false, default: undefined },
  },
  data() {
    return {
      artistName: this.initialArtistName,
      artistFilter: "",
      artworkFilter: "",
      completedArtworksOptions: ["show completed", "show incompleted"],
      completedArtworksSelections: [],
      publishedArtworksOptions: ["show published", "show unpublished"],
      publishedArtworksSelections: [],
    }
  },
  computed: {
    ...mapGetters({ artistNameSlugs: "cms/artists/artistNameSlugs", artistSlugNames: "cms/artists/artistSlugNames" }),
    artistNames() {
      return Object.keys(this.artistNameSlugs)
    },
    artistSlug() {
      return this.artistNameSlugs[this.artistName]
    },
    completedArtworksFilter() {
      if (this.completedArtworksSelections.length === 0 || this.completedArtworksSelections.length === 2) {
        return undefined
      } else if (this.completedArtworksSelections.includes("show completed")) return true
      else return false
    },
    publishedArtworksFilter() {
      if (this.publishedArtworksSelections.length === 0 || this.publishedArtworksSelections.length === 2) {
        return undefined
      } else if (this.publishedArtworksSelections.includes("show published")) return true
      else return false
    },
  },
  watch: {
    artistFilter() {
      this.changeFilter()
    },
    artworkFilter() {
      this.changeFilter()
    },
    completedArtworksSelections() {
      this.changeFilter()
    },
    publishedArtworksSelections() {
      this.changeFilter()
    },
  },
  mounted() {
    if (this.initialArtistSlug) this.artistFilter = this.artistSlugNames[this.initialArtistSlug]
  },
  methods: {
    changeFilter() {
      this.$emit("changeFilter", {
        artistSlug: this.artistNameSlugs[this.artistFilter],
        artworkTitle: this.artworkFilter,
        completed: this.completedArtworksFilter,
        published: this.publishedArtworksFilter,
      })
    },
    removeFilters() {
      this.artistFilter = ""
      this.artworkFilter = ""
      this.completedArtworksSelections = []
      this.publishedArtworksSelections = []
    },
    onModalHide(e) {
      if (e.trigger === "cancel") {
        this.removeFilters()
      }
    },
  },
}
</script>

<style lang="scss" scoped></style>
