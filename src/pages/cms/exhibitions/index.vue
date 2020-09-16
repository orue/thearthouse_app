<template>
  <section class="tables">
    <CMSTableHeader :title="'Exhibitions'" :button-text="'Add Exhibition'" :button-to="'/cms/exhibitions/new'" />
    <ExhibitionsTable :exhibitions="exhibitions" />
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
    await store.dispatch("cms/exhibitions/fetchExhibitions")
  },

  computed: {
    ...mapState({
      exhibitions: (state) => {
        return state.cms.exhibitions.exhibitions
      },
    }),
  },
}
</script>

<style scoped>
span {
  padding-right: 5px;
}
</style>
