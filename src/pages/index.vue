<template>
  <div>
    <Banner :bg-images="frontPageImageUrls" />
  </div>
</template>

<script>
import Banner from "../components/Landing/Banner"
import { mapGetters } from "vuex"
export default {
  components: {
    Banner,
  },
  computed: {
    ...mapGetters("resources", ["frontPageImageUrls"]),
  },
}
</script>
