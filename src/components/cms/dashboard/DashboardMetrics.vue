<template>
  <div class="row">
    <div class="col-md-3 grid-margin stretch-card">
      <div class="card">
        <nuxt-link to="/cms/artists">
          <div class="card-body">
            <p class="card-title text-md-center text-xl-left">
              Number of Artists
            </p>
            <div
              class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
            >
              <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0">
                {{ metrics.artistsCount }}
              </h3>
              <i class="ti-user icon-md text-muted mb-0 mb-md-3 mb-xl-0" />
            </div>
          </div>
        </nuxt-link>
      </div>
    </div>
    <div class="col-md-3 grid-margin stretch-card">
      <div class="card">
        <nuxt-link to="/cms/artworks">
          <div class="card-body">
            <p class="card-title text-md-center text-xl-left">
              Number of Artworks
            </p>
            <div
              class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
            >
              <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0">
                {{ metrics.artworksCount }}
              </h3>
              <i class="ti-image icon-md text-muted mb-0 mb-md-3 mb-xl-0" />
            </div>
          </div>
        </nuxt-link>
      </div>
    </div>
    <div class="col-md-3 grid-margin stretch-card">
      <div class="card">
        <nuxt-link to="/cms/press">
          <div class="card-body">
            <p class="card-title text-md-center text-xl-left">
              Press Item Count
            </p>
            <div
              class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
            >
              <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0">
                {{ metrics.pressCount }}
              </h3>
              <!-- <i class="ti-shopping-cart icon-md text-muted mb-0 mb-md-3 mb-xl-0" /> -->
            </div>
          </div>
        </nuxt-link>
      </div>
    </div>
    <!-- <p class="mb-0 mt-2 text-success">
            10.00%
            <span class="text-black ml-1">
              <small>(30 days)</small>
            </span>
          </p> -->
  </div>
  </div>
  </div>
    <!-- <div class="col-md-3 grid-margin stretch-card">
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
export default {
  name: "DashboardMetrics",
  props: {
    metrics: {
      type: Object,
      required: false,
      default() {
        return { artistsCount: 100, artworksCount: 1000, pressCount: 60 }
      },
    },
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
