<template>
  <section class="tables">
    <CMSTableHeader :title="'Exhibitions'" :button-text="'Add Exhibition'" :button-to="'/cms/exhibitions/new'" />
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
    await store.dispatch("cms/exhibitions/fetchExhibitions")
  },
}
</script>

<style scoped>
span {
  padding-right: 5px;
}
</style>
