<template>
  <!-- Start Main Banner Area -->
  <div class="home-slides-two">
    <client-only>
      <vueper-slides
        lazy
        lazy-load-on-drag
        autoplay
        :fixed-height="true"
        :pause-on-hover="pauseOnHover"
        @autoplay-pause="internalAutoPlaying = false"
        @autoplay-resume="internalAutoPlaying = true"
      >
        <vueper-slide v-for="bgImage in bgImages" :key="bgImage" :image="bgImage" />
      </vueper-slides>
    </client-only>
  </div>
  <!-- End Main Banner Area -->
</template>

<script>
export default {
  name: "Banner",
  props: {
    bgImages: { type: Array, required: true },
  },
  data: function () {
    return {
      pauseOnHover: true,
      autoPlaying: true,
      internalAutoPlaying: true,
    }
  },
}
</script>
<style lang="scss" scoped>
.home-slides-two {
  height: 500px;
}
.vueperslide--loading .vueperslide__content-wrapper {
  display: none !important;
}
.vueperslides--fixed-height {
  height: 500px;
}
</style>
