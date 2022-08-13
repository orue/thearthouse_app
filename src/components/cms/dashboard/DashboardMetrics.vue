<template>
  <div class="row">
    <DashboardMetric title="Artists" :metric="metrics.artistsCount" url="/cms/artists" icon="ti-user" />
    <DashboardMetric title="Artworks" :metric="metrics.artworksCount" url="/cms/artworks" icon="ti-image" />
    <DashboardMetric title="Press Items" :metric="metrics.pressCount" url="/cms/press" icon="ti-announcement" />
    <div class="w-100" />
    <DashboardMetric title="Exhibitions" :metric="metrics.exhibitionsCount" url="/cms/exhibitions" icon="ti-gallery" />
    <DashboardMetric title="Auctions" :metric="metrics.auctionsCount" url="/cms/auctions" icon="ti-hand-stop" />
    <DashboardMetric title="Orders" :metric="metrics.ordersCount" url="/cms/orders" icon="ti-shopping-cart" />
    <DashboardMetric title="Followers" :metric="metrics.followersCount" url="/cms/followers" icon="ti-heart" />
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
