<template>
  <!-- Start Category Boxes Area -->
  <section class="category-boxes-area pt-60">
    <div class="container">
      <b-card-group deck>
        <b-card overlay img-src="../../assets/images/home1.jpg" alt="image" height="278px" img-alt="current-exhibitions">
          <nuxt-link to="/exhibitions">
            <b-card-title>CURRENT EXHIBITIONS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/artists.jpg" alt="image" height="278px" img-alt="artists">
          <nuxt-link to="/artists">
            <b-card-title>ARTISTS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/home3.jpg" alt="image" height="278px" img-alt="press">
          <nuxt-link to="/press">
            <b-card-title>RECENT PRESS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/auctions.jpg" alt="image" height="278px" img-alt="auctions">
          <nuxt-link to="/auctions">
            <b-card-title>AUCTIONS</b-card-title>
          </nuxt-link>
        </b-card>
      </b-card-group>
    </div>
    <div class="container">
      <b-card-group deck>
        <b-card
          overlay
          img-src="../../assets/images/callsForArtists.jpg"
          alt="image"
          height="278px"
          img-alt="calls-for-artists"
        >
          <nuxt-link to="/submissions">
            <b-card-title>Calls for Artists</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/whoWeAre.jpg" alt="image" height="278px" img-alt="who-we-are">
          <nuxt-link to="/about">
            <b-card-title>Who We Are</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/home3.jpg" alt="image" height="278px" img-alt="featured-artist">
          <nuxt-link to="/artists/rebecca-george">
            <b-card-title>Featured Artist</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card overlay img-src="../../assets/images/home1.jpg" alt="image" height="278px" img-alt="exhibitions-archive">
          <nuxt-link to="/auctions">
            <b-card-title>Exhibitions Archive</b-card-title>
          </nuxt-link>
        </b-card>
      </b-card-group>
    </div>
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
