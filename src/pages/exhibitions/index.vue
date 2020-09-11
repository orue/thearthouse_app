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
          <li>Exhibitions</li>
        </ul>
      </div>
    </div>
    <section class="news-area ptb-60">
      <div class="container">
        <div v-for="exhibition in exhibitions" :key="exhibition.id" class="single-blog-post">
          <ExhibitionCard :exhibition="exhibition" />
        </div>
      </div>
    </section>
  </div>
</template>

script
<script>
import { mapState } from "vuex"
import ExhibitionCard from "@/components/frontEnd/exhibitions/ExhibitionCard"

export default {
  components: { ExhibitionCard },
  async fetch({ store }) {
    await store.dispatch("frontEnd/exhibitions/fetchExhibitions")
  },

  computed: {
    ...mapState({
      exhibitions: (state) => state.frontEnd.exhibitions.exhibitions,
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
