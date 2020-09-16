<template>
  <section class="tables">
    <CMSTableHeader :title="'Auctions'" :button-text="'Add Auction'" :button-to="'/cms/auctions/new'" />
    <ExhibitionsTable :exhibitions="auctions" />
    <div />
  </section>
</template>

<script>
import ExhibitionsTable from "@/components/cms/exhibitions/ExhibitionsTable"
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import { mapState } from "vuex"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    ExhibitionsTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/auctions/fetchAuctions")
  },
  computed: {
    ...mapState({
      auctions: (state) => {
        return state.cms.auctions.auctions
      },
    }),
    rows() {
      return this.exhibitions.length
    },
  },
}
</script>

<style scoped>
span {
  padding-right: 5px;
}
</style>
