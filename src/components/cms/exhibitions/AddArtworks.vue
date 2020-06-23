<template>
  <div>
    Choose artworks for this exhibition
    <input v-model="searchText" type="text" />
  </div>
</template>

<script>
export default {
  name: "AddArtworks",
  props: {
    exhibition: { type: Object, required: true },
  },
  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks")
    await store.dispatch("cms/artists/fetchArtists")
  },
  data() {
    return {
      artworks: this.exhibition.artworks,
      searchText: "",
    }
  },
  computed: {
    searchResults() {
      return {}
    },
  },
}
</script>

<style lang="scss" scoped></style>
