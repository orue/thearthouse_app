<template>
  <section class="tables">
    <CMSTableHeader :title="'Auctions'" :button-text="'Add Auction'" :button-to="'/cms/auctions/new'" />
    <EventsTable
      :events="auctions"
      event-type="auctions"
      delete-method="cms/auctions/deleteAuction"
      fetch-method="cms/auctions/fetchAuctions"
      :page-num="pageNum"
      :rows="rows"
    />
    <div />
  </section>
</template>

<script>
import EventsTable from "@/components/cms/events/EventsTable"
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import { mapState } from "vuex"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    EventsTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/auctions/fetchAuctions")
  },
  computed: {
    ...mapState({
      auctions: (state) => {
        return state.cms.auctions.auctions
      },
      pageNum: (state) => {
        return state.cms.auctions.pagination.pageNum
      },
    }),
    rows() {
      return this.auctions.length
    },
  },
  head() {
    return { title: "CMS Auctions - The Art House Gallery" }
  },
}
</script>

<style scoped>
span {
  padding-right: 5px;
}
</style>
