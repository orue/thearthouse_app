<template>
  <div class="img-wrap">
    <img :src="artwork.cmsTableThumbUrl" />
    <b-form-checkbox v-model="selected">
      <h6>{{ artwork.title }}</h6>
      <p>{{ artwork.artistName }}</p>
    </b-form-checkbox>
  </div>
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
