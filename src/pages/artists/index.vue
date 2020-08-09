<template>
  <div ref="top">
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>Artists</li>
        </ul>
      </div>
    </div>
    <section class="news-area ptb-60">
      <div class="container">
        <div v-for="artist in artists" :key="artist.id" class="single-blog-post">
          <ArtistCard :artist="artist" />
        </div>
      </div>
    </section>
  </div>
</template>

script
<script>
import { mapState } from "vuex"
import ArtistCard from "@/components/frontEnd/artists/ArtistCard"

export default {
  components: { ArtistCard },
  async fetch({ store }) {
    await store.dispatch("frontEnd/artists/fetchArtists")
  },

  computed: {
    ...mapState({
      artists: (state) => state.frontEnd.artists.artists,
    }),
  },
}
</script>

<style lang="scss" scoped>
.single-blog-post {
  padding-bottom: 10px;
  margin-bottom: 90px;
}
</style>
