<template>
  <client-only>
    <!-- Start Main Banner Area -->
    <div class="home-slides-two">
      <vueper-slides
        lazy
        lazy-load-on-drag
        autoplay
        :fixed-height="true"
        :pause-on-hover="pauseOnHover"
        @autoplay-pause="internalAutoPlaying = false"
        @autoplay-resume="internalAutoPlaying = true"
      >
        <vueper-slide v-for="bgImage in bgImages" :key="bgImage" :image="bgImage">
          <template v-slot:loader>
            <i class="icon icon-loader spinning" />
            <span>Loading...</span>
          </template>
        </vueper-slide>
      </vueper-slides>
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
.vueperslide--loading .vueperslide__content-wrapper {
  display: none !important;
}
.vueperslides--fixed-height {
  height: 500px;
}
</style>
