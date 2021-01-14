<template>
  <section class="dashboard">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h3 class="font-weight-bold">
              Dashboard
            </h3>
          </div>
          <div class="col-12 col-xl-7" />
        </div>
      </div>
    </div>
    <DashboardMetrics />
  </section>
</template>

<script>
import { mapGetters } from "vuex"
import DashboardMetrics from "@/components/cms/dashboard/DashboardMetrics"

export default {
  name: "Dashboard",
  components: { DashboardMetrics },
  layout: "dashboard",
  async fetch({ store }) {
    await store.dispatch("cms/dashboard/fetchMetrics")
  },
  head() {
    return {
      title: "CMS - The Art House Gallery",
    }
  },
}
</script>
