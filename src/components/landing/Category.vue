<template>
  <!-- Start Category Boxes Area -->
  <section class="category-boxes-area pt-60">
    <div class="container">
      <b-card-group deck>
        <b-card
          v-for="tile in row1Tiles"
          :key="tile.columnId"
          overlay
          :img-src="tile.imageUrl"
          alt="image"
          height="278px"
          :image-alt="tile.title"
        >
          <nuxt-link :to="tile.url">
            <b-card-title>{{ tile.title }} </b-card-title>
          </nuxt-link>
        </b-card>
      </b-card-group>
    </div>
    <div class="container">
      <b-card-group deck>
        <b-card
          v-for="tile in row2Tiles"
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
  computed: {
    row1Tiles() {
      return this.homePageTiles.filter((t) => t.rowId === 1).sort((a, b) => a.columnId - b.columnId)
    },
    row2Tiles() {
      return this.homePageTiles.filter((t) => t.rowId === 2).sort((a, b) => a.columnId - b.columnId)
    },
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
