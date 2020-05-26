<template>
  <section class="tables">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h4 class="font-weight-bold">
              Artworks
            </h4>
          </div>
          <div class="col-12 col-xl-7">
            <div class="d-flex align-items-center justify-content-between flex-wrap">
              <div class="border-right pr-4 mb-3 mb-xl-0" />
              <div class="mb-3 mb-xl-0">
                <b-btn class="btn btn-warning rounded-0 text-white" :to="'/cms/artworks/new'">
                  Add Artwork
                </b-btn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ArtworksTable />
    <div />
  </section>
</template>

<script>
import ArtworksTable from "@/components/cms/artworks/ArtworksTable"

export default {
  layout: "dashboard",

  components: {
    ArtworksTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks")
    await store.dispatch("cms/artists/fetchArtists")
  },
}
</script>
