<template>
  <section class="tables">
    <CMSTableHeader :title="`Search Results: '${searchString}'`" :button-text="''" :button-to="''" />
    <SearchResultsTable />
    <div />
  </section>
</template>

<script>
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import SearchResultsTable from "@/components/cms/SearchResultsTable"
import { mapState } from "vuex"

export default {
  name: "SearchResults",
  layout: "dashboard",
  components: {
    CMSTableHeader,
    SearchResultsTable,
  },
  computed: {
    ...mapState({
      searchString: (state) => {
        return state.resources.searchString
      },
    }),
    rows() {
      return this.searchResults.length
    },
  },
}
</script>
