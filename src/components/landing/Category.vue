<template>
  <!-- Start Category Boxes Area -->
  <section class="category-boxes-area pt-60">
    <div class="container">
      <b-card-group deck>
        <b-card overlay img-src="../../assets/images/home1.jpg" alt="image" height="278px" img-alt="exhibitions">
          <nuxt-link to="/exhibitions">
            <b-card-title>CURRENT EXHIBITIONS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/home2.jpg" alt="image" height="278px" img-alt="exhibitions">
          <nuxt-link to="/artists">
            <b-card-title>ARTISTS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/home3.jpg" alt="image" height="278px" img-alt="exhibitions">
          <nuxt-link to="/press">
            <b-card-title>RECENT PRESS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/home3.jpg" alt="image" height="278px" img-alt="exhibitions">
          <nuxt-link to="/auctions">
            <b-card-title>AUCTIONS</b-card-title>
          </nuxt-link>
        </b-card>
      </b-card-group>
    </div>
    <hr />
  </section>
  <!-- End Category Boxes Area -->
</template>

<style lang="scss" scoped>
.container {
  padding: 35px 0 55px 0;
  margin-bottom: 20px;
}

.card .card-title {
  color: var(--primary);
  background: #222;
  margin-bottom: 1.2rem;
  text-transform: capitalize;
  font-size: 0.875rem;
  font-weight: 500;
  padding-top: 7px;
  padding-right: 20px;
  padding-bottom: 7px;
  padding-left: 20px;
  position: absolute;
  left: 0;
  top: 140px;
}
</style>
