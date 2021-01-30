<template>
  <div class="row">
    <div class="col-md-12 grid-margin">
      <div class="row">
        <div class="col-4 col-xl-5 mb-4 mb-xl-0">
          <h4 class="font-weight-bold">
            Artworks
          </h4>
          <h4 class="font-weight-normal mb-0">
            {{ filter }}
          </h4>
        </div>
        <div class="col-4 col-xl-7">
          <div class="d-flex align-items-center justify-content-between flex-wrap">
            <div class="border-right pr-4 mb-3 mb-xl-0" />
            <div class="border-right pr-4 mb-3 mb-xl-0" />
            <div class="border-right pr-4 mb-3 mb-xl-0" />
            <div class="mb-3 mb-xl-0">
              <ArtworkTableFilters
                :initial-artist-slug="initialArtistSlug"
                :initial-completed="initialCompleted"
                :initial-published="initialPublished"
                @changeFilter="changeFilter"
              />
            </div>
            <div class="mb-3 mb-xl-0">
              <b-btn class="btn btn-warning rounded-0 text-white" @click="$bvModal.show('modal-select-artist')">
                <i class="far fa-plus-square" />
                <span>Add Artwork</span>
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
import ArtworkTableFilters from "./ArtworkTableFilters"
import { mapGetters } from "vuex"

export default {
  components: {
    DropDown,
    ArtworkTableFilters,
  },
  props: {
    filter: { type: String, required: true },
    initialArtistSlug: { type: String, required: false, default: "" },
    initialCompleted: { type: Boolean, required: false, default: undefined },
    initialPublished: { type: Boolean, required: false, default: undefined },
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
    }
  },
  computed: {
    ...mapGetters({
      artistNameSlugs: "cms/artists/artistNameSlugs",
      artistSlugNames: "cms/artists/artistSlugNames",
    }),
    artistNames() {
      return Object.keys(this.artistNameSlugs)
    },
    artistSlug() {
      return this.artistNameSlugs[this.artistName]
    },
  },
  mounted() {
    if (this.initialArtistSlug && this.artistSlugNames) {
      this.artistName = this.artistSlugNames[this.initialArtistSlug]
    }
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
    changeFilter(filter) {
      this.$emit("changeFilter", filter)
    },
  },
}
</script>

<style lang="scss" scoped></style>
