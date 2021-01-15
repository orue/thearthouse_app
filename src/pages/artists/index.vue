<template>
  <div ref="top">
    <BreadCrumbs :items="[{ text: 'Artists', url: '' }]" />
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
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import { mapState } from "vuex"
import ArtistCard from "@/components/frontEnd/artists/ArtistCard"

export default {
  name: "Artists",
  components: { BreadCrumbs, ArtistCard },
  async fetch({ store }) {
    await store.dispatch("frontEnd/artists/fetchArtists")
  },
  data() {
    return {
      seoKeywords:
        this.$store.getters["resources/seoKeywords"].find((kw) => {
          return kw.hid === "artists"
        }) || {},
    }
  },
  computed: {
    ...mapState({
      artists: (state) => state.frontEnd.artists.artists,
    }),
  },
  head() {
    return {
      title: "Artists - The Art House Gallery",
      meta: [this.seoKeywords],
    }
  },
}
</script>

<style lang="scss" scoped>
.single-blog-post {
  padding-bottom: 10px;
  margin-bottom: 90px;
}
</style>
