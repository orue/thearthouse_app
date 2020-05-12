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
    <div class="row">
      <div class="col-md-3 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <p class="card-title text-md-center text-xl-left">
              Number of Artists
            </p>
            <div
              class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
            >
              <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0">
                100
              </h3>
              <i class="ti-user icon-md text-muted mb-0 mb-md-3 mb-xl-0" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <p class="card-title text-md-center text-xl-left">
              Number of Artworks
            </p>
            <div
              class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
            >
              <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0">
                1500
              </h3>
              <i class="ti-image icon-md text-muted mb-0 mb-md-3 mb-xl-0" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <p class="card-title text-md-center text-xl-left">
              Today’s Sales
            </p>
            <div
              class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
            >
              <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0">
                10
              </h3>
              <i class="ti-shopping-cart icon-md text-muted mb-0 mb-md-3 mb-xl-0" />
            </div>
            <p class="mb-0 mt-2 text-success">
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
      </div>
    </div>
    <div class="row" />

    <div class="row" />
    <div class="row" />
    <div class="row" />
  </section>
</template>

<script>
export default {
  layout: "dashboard",
}
</script>
