<template>
  <section class="dashboard">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h4 class="font-weight-bold">
              Dashboard
            </h4>
            <h4 class="font-weight-normal mb-0">
              The Art House Gallery,
            </h4>
          </div>
          <div class="col-12 col-xl-7" />
        </div>
      </div>
    </div>
    <DashboardMetrics :metrics="getMetrics" />
    <div class="row" />

    <div class="row" />
    <div class="row" />
    <div class="row" />
  </section>
</template>

<script>
import { mapGetters } from "vuex"
import DashboardMetrics from "@/components/cms/dashboard/DashboardMetrics"

export default {
  name: "Dashboard",
  components: { DashboardMetrics },
  async fetch({ store }) {
    await store.dispatch("cms/dashboard/fetchMetrics")
  },
  computed: {
    ...mapGetters("cms/dashboard", ["getMetrics"]),
  },
  layout: "dashboard",
}
</script>
