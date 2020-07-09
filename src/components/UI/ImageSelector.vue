<template>
  <b-form-group :label="title" label-align="center">
    <div id="SelectorContainer" class="col-12">
      <div v-for="img in extendedImages" :key="img.imageUrl" class="img-wrap" @click="selectImage(img)">
        <span class="close" @click="removeImage(img)">&times;</span>
        <img ref="selectedImage" :src="img.imageUrl" :class="img.class" />
      </div>
    </div>
  </b-form-group>
</template>
<script>
export default {
  name: "ImageSelector",
  props: {
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    images: { type: Array, required: true },
    preSelectedImage: {
      type: String,
      require: false,
      default() {
        return ""
      },
    },
  },
  data() {
    return { imageUrl: "", selectedImage: this.preSelectedImage }
  },
  computed: {
    extendedImages() {
      return this.images.map((image) => {
        return {
          imageUrl: image.imageUrl,
          title: image.title,
          selected: image.imageUrl === this.selectedImage,
          class: image.imageUrl === this.selectedImage ? "SelectorImage SelectedImage" : "SelectorImage",
        }
      })
    },
  },
  methods: {
    selectImage(img) {
      this.selectedImage = img.imageUrl
    },
    removeImage(img) {
      this.$emit("removeImage", img.imageUrl)
    },
  },
}
</script>
<style lang="scss" scoped>
.SelectedImage {
  border: 2px solid black;
}
.img-wrap {
  margin: 10px;
  position: relative;
  display: inline-block;
  font-size: 0;
}
.img-wrap .close {
  position: absolute;
  top: 2px;
  right: 2px;
  z-index: 100;
  background-color: #fff;
  padding: 5px 2px 2px;
  color: #000;
  font-weight: bold;
  cursor: pointer;
  opacity: 0.2;
  text-align: center;
  font-size: 22px;
  line-height: 10px;
  border-radius: 50%;
}
.img-wrap:hover .close {
  opacity: 1;
}

#SelectorContainer {
  height: 204px;
  overflow-x: auto;
  white-space: nowrap;
  display: inline-block;
  border: 2px solid #f5a623;
}
.SelectorImage {
  height: 180px;
  width: 240px;
  padding: 10px;
  margin: auto;
}
</style>
