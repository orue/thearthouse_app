<template>
  <div>
    <Banner :bg-images="homePageBannerImageUrls" />
    <HomePageTiles :home-page-tiles="homePageTiles" />
  </div>
</template>

<script>
import Banner from "../components/landing/Banner"
import HomePageTiles from "../components/landing/HomePageTiles"

import { mapGetters } from "vuex"
export default {
  name: "HomePage",
  components: {
    Banner,
    HomePageTiles,
  },
  data() {
    return {
      seoKeywords: this.$store.getters["resources/seoKeywords"].find((kw) => {
        return kw.hid === "homePage"
      }),
    }
  },
  computed: {
    ...mapGetters("resources", ["homePageBannerImageUrls"]),
    ...mapGetters("resources", ["homePageTiles"]),
  },
  head() {
    return {
      title: "The Art House Gallery",
      meta: [this.seoKeywords],
    }
  },
}
</script>
