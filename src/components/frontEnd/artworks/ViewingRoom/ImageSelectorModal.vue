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
      @ok="selectWall"
    >
      <p>Image Selector Here</p>
      <SizeForm v-modal="size" title="Wall Dimensions" :show-depth="false" />
    </b-modal>
  </div>
</template>

<script>
import SizeForm from "@/components/cms/artworks/SizeForm.vue"

export default {
  name: "ImageSelectorModal",
  components: { SizeForm },
  data() {
    return {
      size: { height: 0, width: 0 },
    }
  },
  methods: {
    showModal() {
      this.$bvModal.show("walls-modal")
    },
    selectWall() {
      this.$emit("selectWall")
    },
  },
}
</script>
