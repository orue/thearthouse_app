<template>
  <div>
    <b-button variant="primary" @click="showModal"> <i class="fas fa-eye" /> View on your wall </b-button>

    <b-modal
      id="walls-modal"
      ok-title="Select Wall"
      scrollable
      hide-backdrop
      content-class="shadow"
      title="Upload a picture of your wall"
      hide-footer
    >
      <SizeForm v-model="size" title="Wall Dimensions" :show-depth="false" />

      <ImageCropper
        :title="'Cover Image'"
        :original-server-image-url="imageUrl"
        :target-folder="imageUrl"
        :show-choose-image-button="true"
        submit-button-text="Upload"
        :aspect-ratio="4 / 3"
        cover-image-action="frontEnd/artworks/addWall"
        :cropped-file-suffix="'_cropped'"
        @fileUploaded="updateWallImage"
      />
    </b-modal>
  </div>
</template>

<script>
import SizeForm from "@/components/cms/artworks/SizeForm.vue"
import ImageCropper from "@/components/UI/ImageCropper"

export default {
  name: "ImageSelectorModal",
  components: { SizeForm, ImageCropper },
  data() {
    return {
      size: { height: 0, width: 0 },
      imageUrl: "",
    }
  },
  methods: {
    showModal() {
      this.$bvModal.show("walls-modal")
    },
    selectWall() {
      this.$emit("selectWall")
    },
    updateWallImage(image) {
      console.log("updateWallImage")
      console.log({ image, imageUrl: this.imageUrl, size: this.size })
    },
  },
}
</script>
