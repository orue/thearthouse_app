<template>
  <b-form-group horizontal :label="title">
    <BTSImageSelector v-model="selectedImageUrl" :images="editedImages" @removeImage="removeImage" />
  </b-form-group>
</template>

<script>
import BTSImageSelector from "./BTSImageSelector.vue"

export default {
  name: "BTSProfileImage",
  components: {
    BTSImageSelector,
  },
  props: {
    value: { type: Array, required: true },
    targetFolder: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: false,
      default() {
        return "Profile Image"
      },
    },
  },
  data() {
    return {
      editedImages: [],
      selectedImageUrl: "",
    }
  },
  computed: {
    rootStorageUrl() {
      return process.env.fileBaseUrl
    },
  },
  watch: {
    editedImages(newArtworks) {
      this.$emit("input", this.editedImages)
    },
    selectedImageUrl() {
      this.$emit("selectedImage", this.selectedImageUrl)
    },
  },
  mounted() {
    this.value.forEach((image) => {
      this.editedImages.push(image)
    })
  },
  methods: {
    removeImage(urlToRemove) {
      this.editedImages = this.editedImages.filter((image) => {
        return image.imageUrl !== urlToRemove
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.image-div {
  display: flex;
  margin: 25px;
}
.image {
  max-width: 250px;
  margin: 15px;
}
/* horizontal image selector styling */
/* todo: this style is not being applied now - the same code is copied in ImageSelector */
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
/* end horizontal image selector styling */
</style>
