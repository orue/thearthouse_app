<template>
  <div>
    <Banner :bg-images="homePageBannerImageUrls" />
    <Category :home-page-tiles="homePageTiles" />
  </div>
</template>

<script>
import Banner from "../components/Landing/Banner"
import Category from "../components/Landing/Category"

import { mapGetters } from "vuex"
export default {
  components: {
    Banner,
    Category,
  },
  computed: {
    ...mapGetters("resources", ["homePageBannerImageUrls"]),
    ...mapGetters("resources", ["homePageTiles"]),
  },
}
</script>
