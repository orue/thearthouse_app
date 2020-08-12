<template>
  <client-only>
    <!-- Start Main Banner Area -->
    <div class="home-slides-two">
      <carousel
        :autoplay="true"
        :autoplay-timeout="3000"
        :navigation-enabled="true"
        :pagination-enabled="false"
        :scroll-per-page="true"
        :per-page-custom="[
          [0, 1],
          [768, 1],
          [1024, 1],
          [1200, 1],
        ]"
      >
        <slide v-for="bgImage in bgImages" :key="bgImage">
          <div class="banner-section" :style="{ backgroundImage: 'url(' + bgImage + ')' }" />
        </slide>
      </carousel>
    </div>
    <!-- End Main Banner Area -->
  </client-only>
</template>

<script>
export default {
  name: "Banner",
  props: {
    bgImages: { type: Array, required: true },
  },
  // data() {
  //   return {
  //     bgImages: [
  //       "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/frontPage/banner1.jpg",
  //       "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/frontPage/banner2.jpg",
  //       "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/frontPage/banner3.jpg",
  //       "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/frontPage/banner4.jpg",
  //       "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/frontPage/banner5.jpg",
  //       "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/frontPage/banner6.jpg",
  //     ],
  //   }
  // },
}
</script>
