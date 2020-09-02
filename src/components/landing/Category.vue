<template>
  <!-- Start Category Boxes Area -->
  <section class="category-boxes-area pt-60">
    <div class="container">
      <b-card-group deck>
        <b-card
          overlay
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Exhibitions_Image_Card.jpg"
          alt="image"
          height="278px"
          img-alt="current-exhibitions"
        >
          <nuxt-link to="/exhibitions">
            <b-card-title>CURRENT EXHIBITIONS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card
          overlay
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Artists_Image_Card.jpg"
          alt="image"
          height="278px"
          img-alt="artists"
        >
          <nuxt-link to="/artists">
            <b-card-title>ARTISTS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card
          overlay
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Recent_Press_Image_Card.jpg"
          alt="image"
          height="278px"
          img-alt="press"
        >
          <nuxt-link to="/press">
            <b-card-title>RECENT PRESS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card
          overlay
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Auctions_Image_Card.jpg"
          alt="image"
          height="278px"
          img-alt="auctions"
        >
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
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Calls_for_artists_Image_Card.jpg"
          alt="image"
          height="278px"
          img-alt="calls-for-artists"
        >
          <nuxt-link to="/submissions">
            <b-card-title>CALL FOR ARTISTS</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card
          overlay
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Who_we_are_Image_Card.jpg"
          alt="image"
          height="278px"
          img-alt="who-we-are"
        >
          <nuxt-link to="/about">
            <b-card-title>WHO WE ARE</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card
          overlay
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Featured_Artist_Image_Card.jpg"
          alt="image"
          height="278px"
          img-alt="featured-artist"
        >
          <nuxt-link to="/artists/rebecca-george">
            <b-card-title>FEATURED ARTIST</b-card-title>
          </nuxt-link>
        </b-card>
        <b-card
          overlay
          img-src="https://storage.googleapis.com/thearthouse-us.appspot.com/resources/homePage/tiles/Exhibitions_archive_image_card.jpg"
          alt="image"
          height="278px"
          img-alt="exhibitions-archive"
        >
          <nuxt-link to="/auctions">
            <b-card-title>EXHIBITIONS ARCHIVE</b-card-title>
          </nuxt-link>
        </b-card>
      </b-card-group>
    </div>
  </section>
  <!-- End Category Boxes Area -->
</template>

<script>
export default {
  name: "Category",
  props: {
    homePageTiles: { type: Array, required: true },
  },
}
</script>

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
  top: 180px;
}
</style>
