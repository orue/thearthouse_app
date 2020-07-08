<template>
  <div class="col-md-12">
    <ImageUploader v-model="artworkImages" :title="'Upload Artwork Images'" :target-folder="targetFolder" />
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
  computed: {
    targetFolder() {
      return `artworks/${this.artwork.slug}`
    },
  },
  created() {
    this.artworkImages = this.artwork.imageUrls
  },
}
</script>

<style lang="scss" scoped></style>
