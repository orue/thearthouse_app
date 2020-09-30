<template>
  <div class="row">
    <div class="col-md-12 grid-margin">
      <div class="row">
        <div class="col-4 col-xl-5 mb-4 mb-xl-0">
          <h4 class="font-weight-bold">
            {{ title }}
          </h4>
          <nuxt-link v-show="showAllLink" :to="showAllLinkHref">remove filter</nuxt-link>
        </div>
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
        </div>
        <div class="col-8 col-xl-7">
          <div class="d-flex align-items-center justify-content-between flex-wrap">
            <div class="border-right pr-4 mb-3 mb-xl-0" />
            <div class="mb-3 mb-xl-0">
              <b-btn class="btn btn-warning rounded-0 text-white" @click="$bvModal.show('modal-select-artist')">
                <span>Add Artwork</span>
                <i class="far fa-plus-square" />
              </b-btn>
            </div>
          </div>
        </div>
        <b-modal
          id="modal-select-artist"
          header-bg-variant="secondary"
          header-text-variant="light"
          button-size="sm"
          ok-title="Next"
          hide-backdrop
          class="modal-xl"
          content-class="shadow"
          title="Select an Artist"
          :ok-disabled="artistName === ''"
          @ok="handleOk"
        >
          <form ref="form" @submit.stop.prevent="handleNext">
            <DropDown v-model="artistName" title="Please select one of your existing artists." :options="artistNames" />
          </form>
        </b-modal>
      </div>
    </div>
  </div>
</template>

<script>
import DropDown from "@/components/UI/DropDown"
import { mapGetters } from "vuex"

export default {
  components: {
    DropDown,
  },
  props: {
    title: { type: String, required: true },
    buttonText: {
      type: String,
      required: false,
      default() {
        return "Add"
      },
    },
    buttonTo: {
      type: String,
      required: false,
      default() {
        return "new"
      },
    },
    showAllLink: {
      type: Boolean,
      required: false,
      default() {
        return false
      },
    },
    showAllLinkHref: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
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
    handleOk() {
      this.handleNext()
    },
    handleNext() {
      this.$store.commit("cms/artworks/setArtistSlug", this.artistSlug)
      const url = `/cms/artworks/new`
      this.$router.push(url)
    },
    changeFilter() {
      this.$emit("changeFilter", {
        artistSlug: this.artistNameSlugs[this.artistFilter],
        completed: this.completedArtworksFilter,
        published: this.publishedArtworksFilter,
      })
    },
  },
}
</script>

<style lang="scss" scoped></style>
