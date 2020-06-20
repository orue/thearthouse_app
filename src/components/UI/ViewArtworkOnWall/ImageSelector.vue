<template>
  <b-form-group :label="title" label-align="center">
    <div id="SelectorContainer">
      <img v-for="img in imageUrls" :key="img" :src="img" class="SelectorImage" />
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
#SelectorContainer {
  height: 600px;
  overflow-y: auto;
  border: 2px solid #f5a623;
}
.SelectorImage {
  height: 180px;
  width: 240px;
  padding: 10px;
  margin: auto;
}
</style>
