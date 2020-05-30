<template>
  <section class="tables">
    <CMSTableHeader :title="'Press'" :button-text="'Add Press Item'" :button-to="'new'" />
    <PressTable />
    <div />
  </section>
</template>

<script>
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import PressTable from "@/components/cms/press/PressTable"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    PressTable,
  },

  async fetch({ store }) {
    await store.dispatch("cms/press/fetchPress")
  },
}
</script>
