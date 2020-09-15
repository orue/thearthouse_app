<template>
  <section class="tables">
    <CMSTableHeader :title="'Auctions'" :button-text="'Add Auction'" :button-to="'/cms/auctions/new'" />
    <ExhibitionsTable />
    <div />
  </section>
</template>

<script>
import ExhibitionsTable from "@/components/cms/exhibitions/ExhibitionsTable"
import CMSTableHeader from "@/components/cms/CMSTableHeader"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    ExhibitionsTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/auctions/fetchAuctions")
  },
}
</script>

<style scoped>
span {
  padding-right: 5px;
}
</style>
