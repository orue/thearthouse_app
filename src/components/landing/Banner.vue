<template>
  <client-only>
    <!-- Start Main Banner Area -->
    <div class="home-slides-two">
      <carousel
        :autoplay="true"
        :center-mode="true"
        :autoplay-timeout="2000"
        :autoplay-hover-pause="true"
        :navigation-enabled="true"
        :pagination-enabled="true"
        :pagination-position="'bottom-overlay'"
        :scroll-per-page="true"
        :touch-drag="true"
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
}
</script>
<style lang="scss" scoped>
.banner-section {
  height: 650px;
  position: relative;
  z-index: 1;
  background: {
    position: center center;
    size: cover;
    repeat: no-repeat;
  }
}
</style>
