<template>
  <b-form-group>
    <div class="col-12">
      <div class="img-wrap">
        <img :src="coverImageUrl" />
      </div>
      <!-- <b-form-checkbox v-model="selected">
        <h4>{{ label }}</h4>
      </b-form-checkbox> -->
    </div>
  </b-form-group>
</template>

<script>
export default {
  name: "AddArtworksModalCard",
  props: {
    artwork: { type: Object, required: true },
    idx: { type: Number, required: true },
  },
  data() {
    return { selected: false }
  },
  computed: {
    coverImageUrl() {
      return this.artwork.cmsTableThumbUrl
    },
    title() {
      return this.artwork.title
    },
    artistName() {
      return this.artwork.artistName
    },
    label() {
      return `${this.title} (${this.artistName})`
    },
  },
}
</script>
<style lang="scss" scoped>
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
</style>
