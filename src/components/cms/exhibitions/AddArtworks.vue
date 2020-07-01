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
    artworks: { type: Array, required: true },
  },
  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks")
    await store.dispatch("cms/artists/fetchArtists")
  },
  data() {
    return {
      editedArtworks: this.artworks.map((o) => ({ ...o })),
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
