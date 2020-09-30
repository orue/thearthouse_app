<template>
  <div class="col-4">
    <DropDown v-model="artistFilter" title="Artist" :options="artistNames" />
    <b-form-checkbox-group
      v-model="completedArtworksSelections"
      label="Completed Artworks"
      :options="completedArtworksOptions"
    />
    <b-form-checkbox-group
      v-model="publishedArtworksSelections"
      label="Published Artworks"
      :options="publishedArtworksOptions"
    />
    <label @click="removeFilters">remove all filters</label>
  </div>
</template>

<script>
import DropDown from "@/components/UI/DropDown"
import { mapGetters } from "vuex"

export default {
  name: "ArtworkFilters",
  components: {
    DropDown,
  },
  data() {
    return {
      artistName: "",
      artistFilter: "",
      completedArtworksOptions: ["show completed", "show incompleted"],
      completedArtworksSelections: [],
      publishedArtworksOptions: ["show published", "show unpublished"],
      publishedArtworksSelections: [],
    }
  },
  computed: {
    ...mapGetters({ artistNameSlugs: "cms/artists/artistNameSlugs" }),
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
    completedArtworksSelections() {
      this.changeFilter()
    },
    publishedArtworksSelections() {
      this.changeFilter()
    },
  },
  methods: {
    changeFilter() {
      this.$emit("changeFilter", {
        artistSlug: this.artistNameSlugs[this.artistFilter],
        completed: this.completedArtworksFilter,
        published: this.publishedArtworksFilter,
      })
    },
    removeFilters() {
      this.artistFilter = ""
      this.completedArtworksSelections = []
      this.publishedArtworksSelections = []
    },
  },
}
</script>

<style lang="scss" scoped></style>
