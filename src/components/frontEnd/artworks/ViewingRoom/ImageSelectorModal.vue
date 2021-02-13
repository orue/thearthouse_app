<template>
  <div>
    <!-- <a href="#" class="card-link text-primary" @click="showModal"> -->
      <b-button variant="primary" @click="showModal"> <i class="fas fa-download" /> View on your wall </b-button>
      <!-- <h4>View on your wall</h4> -->
    </a>

    <b-modal
      id="walls-modal"
      ok-title="Select Wall"
      scrollable
      hide-backdrop
      content-class="shadow"
      title="Terms of Use"
      @ok="selectWall"
    >
      <p>Image Selector Here</p>
    </b-modal>
  </div>
</template>

<script>
export default {
  name: "ImageSelectorModal",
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
