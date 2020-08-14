<template>
  <div class="row">
    <div class="col-md-4 artist-info">
      <h3 class="card-title">
        <nuxt-link :to="`/artists/${artist.slug}`"> {{ artist.name }} </nuxt-link>
      </h3>
      <h6>
        Total works:
        <span>
          <b-badge pill variant="warning"> {{ artist.totalArtworksCount }} </b-badge>
        </span>
      </h6>
      <nuxt-link :to="`/artists/${artist.slug}`">
        <b-btn class="btn-sm">
          View Artist Profile
        </b-btn>
      </nuxt-link>
      <div class="card-text">
        <h6>Related Categories:</h6>
        <p>
          {{ artist.relatedCategories }}
        </p>
      </div>
    </div>
    <div class="col-md-8">
      <p>Notable Works</p>
      <nuxt-link :to="`/artists/${artist.slug}`">
        <b-col v-for="artwork in artist.artworks" :key="artwork.id" class="img-column">
          <b-img :src="artwork.coverImageUrl" :alt="artwork.title" class="img-fluid w-100" />
        </b-col>
      </nuxt-link>
      <br />
    </div>
  </div>
</template>

<script>
export default {
  name: "ArtistCard",
  props: {
    artist: { type: Object, required: true },
  },
}
</script>

<style lang="scss" scoped>
.artist-info {
  padding-left: 30px;
}
.card-text {
  padding-top: 60px;
}
h3 > a {
  text-transform: none;
  font-style: normal;
  position: relative;
  color: #222222;
  text-decoration: none;
}

h3 > a:hover {
  position: relative;
  color: #df8023;
  text-decoration: none;
}

h3 > a::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 2px;
  bottom: 0;
  left: 0;
  background-color: #df8023;
  visibility: hidden;
  transform: scaleX(0);
  transition: all 0.3s ease-in-out 0s;
}

h3 > a:hover::before {
  visibility: visible;
  transform: scaleX(1);
}
.img-column {
  float: left;
  width: 25%;
  padding: 3px;
}
</style>
