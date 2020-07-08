<template>
  <b-form-group :label="title" label-align="center">
    <div id="SelectorContainer" class="col-12">
      <img
        v-for="img in images"
        :key="img.imageUrl"
        ref="selectedImage"
        :src="img.imageUrl"
        :class="img.class"
        @click="selectImage(img)"
      />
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
    imageUrls: { type: Array, required: true },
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
    images() {
      return this.imageUrls.map((imageUrl) => {
        return {
          imageUrl,
          selected: imageUrl === this.selectedImage,
          class: imageUrl === this.selectedImage ? "SelectorImage SelectedImage" : "SelectorImage",
        }
      })
    },
  },
  methods: {
    selectImage(img) {
      this.selectedImage = img.imageUrl
    },
  },
}
</script>
<style lang="scss" scoped>
#SelectorContainer {
  height: 200px;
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

.SelectedImage {
  border: 2px solid black;
}
</style>
