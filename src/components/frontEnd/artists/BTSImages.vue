<template>
  <b-card-group columns>
    <client-only>
      <CoolLightBox
        :items="imageUrls"
        :index="index"
        :effect="'fade'"
        :use-zoom-bar="true"
        :full-screen="true"
        @close="index = null"
      />
    </client-only>
    <div v-for="(btsImage, imgIndex) in btsImages" :key="imgIndex">
      <b-card class="zoom-in" :img-src="btsImage.imageUrl" alt="Behind the Scenes" top @click="onImgClick(imgIndex)">
        <b-card-text>
          <div class="artwork-info">
            <p>{{ btsImage.caption }}</p>
          </div>
        </b-card-text>
      </b-card>
    </div>
  </b-card-group>
</template>

<script>
export default {
  name: "BTSImages",
  props: { btsImages: { type: Array, required: true } },
  data() {
    return {
      index: null,
    }
  },
  computed: {
    imageUrls() {
      return this.btsImages.map((a) => a.imageUrl)
    },
  },
  methods: {
    onImgClick(index) {
      this.index = index
    },
  },
}
</script>

<style lang="scss" scoped>
.zoom-in {
  cursor: zoom-in;
}
.card {
  border: none;
}

.card .card-body {
  padding-top: 0.5rem;
  padding-left: 0.5rem;
}
</style>
