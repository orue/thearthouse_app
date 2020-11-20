<template>
  <div>
    <Banner :bg-images="homePageBannerImageUrls" />
    <HomePageTiles :home-page-tiles="homePageTiles" />
  </div>
</template>

<script>
import Banner from "../components/Landing/Banner"
import HomePageTiles from "../components/Landing/HomePageTiles"

import { mapGetters } from "vuex"
export default {
  components: {
    Banner,
    HomePageTiles,
  },
  computed: {
    ...mapGetters("resources", ["homePageBannerImageUrls"]),
    ...mapGetters("resources", ["homePageTiles"]),
  },
}
</script>
