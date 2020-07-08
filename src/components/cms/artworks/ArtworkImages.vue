<template>
  <div class="col-md-12">
    <ImageUploader v-model="artworkImages" :title="'Upload Artwork Images'" />
  </div>
</template>

<script>
import ImageUploader from "@/components/UI/ImageUploader"

export default {
  name: "ArtworkImages",
  components: { ImageUploader },
  props: { artwork: { type: Object, required: true } },
  data() {
    return {
      artworkImages: [],
    }
  },
  created() {
    this.artworkImages = this.artwork.imageUrls
  },
}
</script>

<style lang="scss" scoped></style>
