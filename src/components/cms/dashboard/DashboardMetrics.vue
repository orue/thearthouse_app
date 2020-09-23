<template>
  <div class="row">
    <DashboardMetric title="Artists" :metric="metrics.artistsCount" url="/cms/artists" icon="ti-user" />
    <DashboardMetric title="Artworks" :metric="metrics.artworksCount" url="/cms/artworks" icon="ti-image" />
    <DashboardMetric title="Press Items" :metric="metrics.pressCount" url="/cms/press" icon="ti-announcement" />
    <div class="w-100" />
    <DashboardMetric title="Exhibitions" :metric="metrics.exhibitionsCount" url="/cms/exhibitions" icon="ti-gallery" />
    <DashboardMetric title="Auctions" :metric="metrics.auctionsCount" url="/cms/auctions" icon="ti-hand-stop" />

    <!-- <p class="mb-0 mt-2 text-success">
            10.00%
            <span class="text-black ml-1">
              <small>(30 days)</small>
            </span>
          </p>
    </div>
    </div>
    </div>
    <div class="col-md-3 grid-margin stretch-card">
      <div class="card">
        <div class="card-body">
          <p class="card-title text-md-center text-xl-left">
            Total Items on Auctions
          </p>
          <div
            class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
          >
            <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0">
              5
            </h3>
            <i class="ti-hand-stop icon-md text-muted mb-0 mb-md-3 mb-xl-0" />
          </div>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
import DashboardMetric from "./DashboardMetric"
import { mapGetters } from "vuex"

export default {
  name: "DashboardMetrics",
  components: { DashboardMetric },
  computed: {
    ...mapGetters("cms/dashboard", ["metrics"]),
  },

  scripts: {
    redirect(path) {
      this.$router.push(path)
    },
  },
  layout: "dashboard",
}
</script>

<style lang="scss" scoped></style>
