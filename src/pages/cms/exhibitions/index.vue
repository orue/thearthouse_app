<template>
  <section class="tables">
    <CMSTableHeader :title="'Exhibitions'" :button-text="'Add Exhibition'" :button-to="'/cms/exhibitions/new'" />
    <EventsTable
      :events="exhibitions"
      event-type="exhibitions"
      delete-method="cms/exhibitions/deleteExhibition"
      fetch-method="cms/exhibitions/fetchExhibitions"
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
    await store.dispatch("cms/exhibitions/fetchExhibitions")
  },

  computed: {
    ...mapState({
      exhibitions: (state) => {
        return state.cms.exhibitions.exhibitions
      },
      pageNum: (state) => {
        return state.cms.exhibitions.pagination.pageNum
      },
    }),
    rows() {
      return this.exhibitions.length
    },
  },
  head() {
    return { title: "CMS Exhibitions - The Art House Gallery" }
  },
}
</script>

<style scoped>
span {
  padding-right: 5px;
}
</style>
