<template>
  <section class="tables">
    <CMSTableHeader :title="'Artists'" :button-text="'Add Artist'" :button-to="'/cms/artists/new'" />
    <ArtistsTable />
    <div />
  </section>
</template>

<script>
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import ArtistsTable from "@/components/cms/artists/ArtistsTable"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    ArtistsTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/artists/fetchArtists")
  },
  head() {
    return { title: "CMS Artists - The Art House Gallery" }
  },
}
</script>
