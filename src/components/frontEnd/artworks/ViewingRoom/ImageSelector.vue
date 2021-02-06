<template>
  <div class="row">
    <div id="SelectorContainer" class="col-12">
      <div v-for="img in extendedImages" :key="img.idx" class="img-wrap" @click="selectImage(img)">
        <img :src="img.imageUrl" :class="img.class" height="100px" width="100px" />
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "ImageSelector",
  props: {
    images: { type: Array, required: true },
    value: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      selectedImageUrl: "",
      selectedImageTitle: "",
    }
  },
  computed: {
    extendedImages() {
      return this.images.map((image, idx) => {
        return {
          idx: idx,
          ...image,
          selected: image.imageUrl === this.selectedImageUrl,
          class: image.imageUrl === this.selectedImageUrl ? "SelectorImage SelectedImage" : "SelectorImage",
        }
      })
    },
  },
  created() {
    const selectedImage = this.extendedImages.find((img) => {
      return img.imageUrl === this.value
    })
    if (selectedImage) this.selectImage(selectedImage)
  },
  methods: {
    selectImage(img) {
      this.selectedImageUrl = img.imageUrl
      this.selectedImageTitle = img.title
      this.$emit("input", img)
    },
    removeImage(img) {
      this.$emit("removeImage", img.imageUrl)
      this.selectImage({})
    },
  },
}
</script>
<style lang="scss" scoped>
.SelectedImage {
  border: 2px solid black;
}
.SelectorImage {
  width: 200px;
  padding: 10px;
  margin: auto;
}
.img-wrap {
  margin: 10px;
  position: relative;
  display: inline-block;
  font-size: 0;
}

#SelectorContainer {
  height: 100px;
  overflow-x: auto;
  border: 2px solid #f5a623;
}
</style>
