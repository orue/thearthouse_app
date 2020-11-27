<template>
  <div class="row artist-card" @click="$router.push(artistUrl)">
    <div class="col-md-4 artist-info">
      <h3 class="card-title">
        <nuxt-link :to="artistUrl"> {{ artist.name }} </nuxt-link>
      </h3>
      <h5 class="artist-nationality">{{ artist.nationality }}, {{ artist.dateOfBirth | formatYear }}</h5>
      <h6>
        Total works:
        <span>
          {{ artist.publishedArtworksCount }}
        </span>
      </h6>

      <div class="card-text">
        <h6>Related Categories:</h6>
        <p>
          {{ artist.relatedCategories }}
        </p>
      </div>
    </div>
    <div class="col-md-8">
      <b-col v-for="artwork in artist.artworks" :key="artwork.id" class="img-column">
        <b-img :src="artwork.coverImageUrl" :alt="artwork.title" class="img-fluid w-100" />
      </b-col>
      <!-- <client-only>
        <vueper-slides
          class="no-shadow img-column"
          :visible-slides="4"
          :bullets="false"
          slide-multiple
          :gap="2"
          :slide-ratio="1 / 4"
          :arrows-outside="false"
          :dragging-distance="50"
          :breakpoints="{ 800: { visibleSlides: 2, slideMultiple: 2 } }"
        >
          <vueper-slide v-for="artwork in artist.artworks" :key="artwork.id" :image="artwork.thumbUrl_x180" />
        </vueper-slides>
      </client-only> -->
    </div>
  </div>
</template>

<script>
export default {
  name: "ArtistCard",
  props: {
    artist: { type: Object, required: true },
  },
  computed: {
    artistUrl() {
      return `/artists/${this.artist.slug}`
    },
  },
}
</script>

<style lang="scss" scoped>
.artist-card {
  cursor: pointer;
}
.artist-info {
  padding-left: 30px;
}
.card-title {
  margin-bottom: 0.25rem;
}
.artist-nationality {
  padding-bottom: 10px;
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
  color: var(--primary);
  text-decoration: none;
}

h3 > a::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 2px;
  bottom: 0;
  left: 0;
  background-color: var(--primary);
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
