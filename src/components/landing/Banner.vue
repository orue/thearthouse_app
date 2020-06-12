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
        <slide>
          <div class="banner-section item-bg1" />
        </slide>
        <slide>
          <div class="banner-section item-bg2" />
        </slide>
        <slide>
          <div class="banner-section item-bg3" />
        </slide>
        <slide>
          <div class="banner-section item-bg4" />
        </slide>
        <slide>
          <div class="banner-section item-bg5" />
        </slide>
        <slide>
          <div class="banner-section item-bg6" />
        </slide>
      </carousel>
    </div>
    <!-- End Main Banner Area -->
  </client-only>
</template>

<script>
export default {
  name: "Banner",
}
</script>
