<template>
  <section class="tables">
    <CMSTableHeader :title="'Press'" :button-text="'Add Press Item'" :button-to="'/cms/press/new'" />
    <PressTable />
    <div />
  </section>
</template>

<script>
import PressTable from "@/components/cms/press/PressTable"
import CMSTableHeader from "@/components/cms/CMSTableHeader"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    PressTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/press/fetchPress")
  },
  head() {
    return { title: "CMS Press - The Art House Gallery" }
  },
}
</script>

<style scoped>
span {
  padding-right: 5px;
}
</style>
