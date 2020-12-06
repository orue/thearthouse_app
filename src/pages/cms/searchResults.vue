<template>
  <section class="tables">
    <CMSTableHeader :title="'Search Results'" :button-text="''" :button-to="''" />
    <SearchResultsTable />
    <div />
  </section>
</template>

<script>
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import SearchResultsTable from "@/components/cms/SearchResultsTable"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    SearchResultsTable,
  },
}
</script>
