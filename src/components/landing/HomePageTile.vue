<template>
  <b-card
    :key="tile.columnId"
    overlay
    :img-src="tile.imageUrl"
    alt="image"
    height="278px"
    :image-alt="tile.title"
    @click="$router.push(tile.url)"
  >
    <nuxt-link :to="tile.url">
      <b-card-title>{{ tile.title }} </b-card-title>
    </nuxt-link>
  </b-card>
</template>

<script>
export default {
  name: "HomePageTile",
  props: {
    tile: { type: Object, required: true },
  },
}
</script>

<style lang="scss" scoped>
.container {
  padding: 35px 0 55px 0;
  margin-bottom: 20px;
}

.card {
  cursor: pointer;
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
