<template>
  <b-form-group :label="title" label-align="center">
    <img v-for="img in imageUrls" :key="img" :src="img" class="imageSelector" />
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
    selectedImage: {
      type: String,
      require: false,
      default() {
        return ""
      },
    },
  },
  data() {
    return { imageUrl: "" }
  },
}
</script>

<style lang="scss" scoped>
.imageSelector {
  height: 300px;
  width: 400px;
  padding: 10px;
}
</style>
