<template>
  <div>
    <Banner :bg-images="frontPageImageUrls" />
    <Category />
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
    ...mapGetters("resources", ["frontPageImageUrls"]),
  },
}
</script>
