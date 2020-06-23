<template>
  <div />
</template>

<script>
export default {
  name: "AddArtworks",

  async fetch({ store }) {
    await store.dispatch("cms/artworks/fetchArtworks")
    await store.dispatch("cms/artists/fetchArtists")
  },
}
</script>

<style lang="scss" scoped></style>
