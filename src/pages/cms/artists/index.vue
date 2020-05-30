<template>
  <section class="tables">
    <ArtistsHeader />
    <ArtistsTable />
    <div />
  </section>
</template>

<script>
import ArtistsHeader from "@/components/cms/artists/ArtistsHeader"
import ArtistsTable from "@/components/cms/artists/ArtistsTable"

export default {
  layout: "dashboard",

  components: {
    ArtistsHeader,
    ArtistsTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/artists/fetchArtists")
  },
}
</script>
