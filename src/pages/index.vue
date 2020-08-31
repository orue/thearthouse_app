<template>
  <div>
    <Banner :bg-images="frontPageImageUrls" />
    <Category />
    <Subscribe />
  </div>
</template>

<script>
import Banner from "../components/Landing/Banner"
import Category from "../components/Landing/Category"
import Subscribe from "../components/frontEnd/home/Subscribe"
import { mapGetters } from "vuex"
export default {
  components: {
    Banner,
    Category,
    Subscribe,
  },
  computed: {
    ...mapGetters("resources", ["frontPageImageUrls"]),
  },
}
</script>
