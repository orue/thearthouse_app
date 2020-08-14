<template>
  <!-- Start Category Boxes Area -->
  <section class="category-boxes-area pt-60">
    <div class="container">
      <div class="row">
        <div class="col-lg-3 col-sm-6 col-md-6">
          <div class="single-category-boxes">
            <img src="../../assets/images/home1.jpg" alt="image" height="278px" />

            <h3>CURRENT EXHIBITIONS</h3>

            <nuxt-link to="/exhibitions" class="link-btn" />
          </div>
        </div>

        <div class="col-lg-3 col-sm-6 col-md-6">
          <div class="single-category-boxes">
            <img src="../../assets/images/home2.jpg" height="270px" alt="image" />

            <h3>ARTISTS</h3>

            <nuxt-link to="/artists" class="link-btn" />
          </div>
        </div>

        <div class="col-lg-3 col-sm-6 col-md-6">
          <div class="single-category-boxes">
            <img src="../../assets/images/home3.jpg" height="270px" alt="image" />

            <h3>RECENT PRESS</h3>

            <nuxt-link to="/press" class="link-btn" />
          </div>
        </div>

        <div class="col-lg-3 col-sm-6 col-md-6">
          <div class="single-category-boxes">
            <img src="../../assets/images/home4.jpg" height="270px" alt="image" />

            <h3>AUCTIONS</h3>

            <nuxt-link to="/auctions" class="link-btn" />
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- End Category Boxes Area -->
</template>

<style lang="scss" scoped>
.container {
  padding: 35px 0 35px 0;
}
</style>
