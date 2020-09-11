<template>
  <div class="row">
    <div class="col-md-4 exhibition-info">
      <h3 class="card-title">
        <nuxt-link :to="`/exhibitions/${exhibition.slug}`"> {{ exhibition.title }} </nuxt-link>
      </h3>
      <h5 class="exhibition-nationality">
        {{ exhibition.venue }}{{ exhibition.venue ? ", " : "" }} {{ exhibition.eventStartDate | formatDate }} -
        {{ exhibition.eventEndDate | formatDate }}
      </h5>
      <h6 />

      <div class="card-text">
        <h6 />
      </div>
    </div>
    <div class="col-md-8">
      <b-col v-for="artwork in topFourArtworks" :key="artwork.id" class="img-column">
        <b-img :src="artwork.coverImageUrl" :alt="artwork.title" class="img-fluid w-100" />
      </b-col>
    </div>
  </div>
</template>

<script>
export default {
  name: "ExhibitionCard",
  props: {
    exhibition: { type: Object, required: true },
  },
  computed: {
    topFourArtworks() {
      return this.exhibition.artworks.filter((a) => a.orderId <= 4)
    },
  },
}
</script>

<style lang="scss" scoped>
.exhibition-info {
  padding-left: 30px;
}
.card-title {
  margin-bottom: 0.25rem;
}
.exhibition-nationality {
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
